"""
enhancement.py
--------------
All image enhancement techniques used in this project.

Every function takes an 8-bit BGR image (the format OpenCV uses) and returns a
new 8-bit BGR image, so the techniques can be joined together like building
blocks. The original image is never changed.
"""

import cv2
import numpy as np


# ---------------------------------------------------------------------------
# 1. COLOUR CORRECTION
# ---------------------------------------------------------------------------
def color_correction(img, strength=0.9, balance=1.0, max_gain=2.5):
    """
    Remove a green or blue color cast in two small steps.

    Step A - channel compensation:
        Water absorbs red light first, so the red channel is very weak. We
        rebuild weak channels by borrowing detail from the strongest channel
        (green or blue).
    Step B - Gray World white balance:
        Assume the average color of a scene should be gray, and scale each
        channel until the three averages match.

    strength : how much is borrowed from the strongest channel (0 to 1)
    balance  : 1.0 = full Gray World, 0.5 = half way. A lower value keeps some
               blue in the water, because open water really is blue.
    max_gain : safety limit, so a nearly empty channel is not over-amplified
    """
    x = img.astype(np.float32) / 255.0
    means = x.reshape(-1, 3).mean(axis=0)          # average of B, G and R
    ref = int(np.argmax(means))                    # index of strongest channel
    strongest = x[:, :, ref].copy()

    # Step A: compensate the two weaker channels
    for c in range(3):
        if c != ref:
            missing = means[ref] - means[c]
            x[:, :, c] += strength * missing * (1 - x[:, :, c]) * strongest

    # Step B: Gray World white balance
    means = x.reshape(-1, 3).mean(axis=0)
    gains = np.minimum(means.mean() / (means + 1e-6), max_gain)
    x = x * gains ** balance

    return (np.clip(x, 0, 1) * 255).astype(np.uint8)


# ---------------------------------------------------------------------------
# 2. DEHAZING (Dark Channel Prior)
# ---------------------------------------------------------------------------
def _guided_filter(guide, src, radius, eps):
    """Edge-preserving smoothing. Keeps the haze map aligned with objects."""
    size = (radius, radius)
    mean_g = cv2.blur(guide, size)
    mean_s = cv2.blur(src, size)
    cov = cv2.blur(guide * src, size) - mean_g * mean_s
    var = cv2.blur(guide * guide, size) - mean_g * mean_g
    a = cov / (var + eps)
    b = mean_s - a * mean_g
    return cv2.blur(a, size) * guide + cv2.blur(b, size)


def dehaze(img, omega=0.75, t_min=0.4):
    """
    Remove haze using the Dark Channel Prior (He et al.).

    Haze model:   I = J * t + A * (1 - t)
        I = hazy image we have        J = clear image we want
        t = transmission (how much light reaches the camera)
        A = color of the haze itself

    omega : how much haze to remove (1.0 = all of it, which looks unnatural)
    t_min : lower limit of t, so noise in very hazy areas is not amplified
    """
    x = img.astype(np.float32) / 255.0
    h, w = x.shape[:2]
    patch = max(7, min(h, w) // 40) | 1            # odd patch size
    kernel = np.ones((patch, patch), np.uint8)

    # Dark channel: darkest value among B, G, R in a small neighborhood
    dark = cv2.erode(x.min(axis=2), kernel)

    # Haze color A: average of the 0.1% haziest pixels
    count = max(1, h * w // 1000)
    haziest = np.argsort(dark.ravel())[-count:]
    A = x.reshape(-1, 3)[haziest].mean(axis=0)

    # Transmission map, then smooth it without blurring object edges
    t = 1 - omega * cv2.erode((x / (A + 1e-6)).min(axis=2), kernel)
    gray = cv2.cvtColor(x, cv2.COLOR_BGR2GRAY)
    t = _guided_filter(gray, t.astype(np.float32), radius=patch * 4, eps=1e-3)
    t = np.clip(t, t_min, 1)[:, :, None]

    # Solve the haze model for the clear image J
    J = (x - A) / t + A
    return (np.clip(J, 0, 1) * 255).astype(np.uint8)


# ---------------------------------------------------------------------------
# 3. DENOISING (Bilateral filter)
# ---------------------------------------------------------------------------
def denoise(img, diameter=7, sigma_color=25, sigma_space=5):
    """
    Smooth small random noise but keep edges.

    A pixel is averaged only with neighbors that are close to it AND have a
    similar color, so noise is reduced while object borders stay sharp.
    """
    return cv2.bilateralFilter(img, diameter, sigma_color, sigma_space)


# ---------------------------------------------------------------------------
# 4. CLAHE (Contrast Limited Adaptive Histogram Equalization)
# ---------------------------------------------------------------------------
def clahe(img, clip_limit=2.0, tiles=8):
    """
    Increase local contrast.

    The image is divided into tiles and the histogram of each tile is
    equalized separately. clip_limit stops noise from being over-amplified.
    Only the L (lightness) channel of LAB is changed, so colors stay stable.
    """
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=clip_limit, tileGridSize=(tiles, tiles)).apply(l)
    return cv2.cvtColor(cv2.merge([l, a, b]), cv2.COLOR_LAB2BGR)


# ---------------------------------------------------------------------------
# 5. SHARPENING (Unsharp mask)
# ---------------------------------------------------------------------------
def sharpen(img, amount=0.6, sigma=1.2):
    """
    Make edges and texture clearer.

    detail = image - blurred image
    result = image + amount * detail
    """
    blurred = cv2.GaussianBlur(img, (0, 0), sigma)
    return cv2.addWeighted(img, 1 + amount, blurred, -amount, 0)


# ---------------------------------------------------------------------------
# 6. ADAPTIVE GAMMA CORRECTION
# ---------------------------------------------------------------------------
def gamma_correction(img, target=0.5, low=0.6, high=1.4):
    """
    Correct the brightness with the power law: output = input ^ gamma.

    gamma < 1 brightens and gamma > 1 darkens. Gamma is calculated from the
    image itself so that its average brightness moves towards `target`.
    low and high keep the correction moderate.
    """
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY) / 255.0
    mean = float(np.clip(gray.mean(), 0.01, 0.99))
    gamma = float(np.clip(np.log(target) / np.log(mean), low, high))
    table = ((np.arange(256) / 255.0) ** gamma * 255).astype(np.uint8)
    return cv2.LUT(img, table)


# ---------------------------------------------------------------------------
# 7. MULTI-SCALE IMAGE FUSION
# ---------------------------------------------------------------------------
def _weight_map(img):
    """Give a high weight to pixels that are detailed, colorful and well lit."""
    x = img.astype(np.float32) / 255.0
    gray = cv2.cvtColor(x, cv2.COLOR_BGR2GRAY)
    detail = np.abs(cv2.Laplacian(gray, cv2.CV_32F))
    color = x.std(axis=2)
    exposure = np.exp(-((gray - 0.5) ** 2) / (2 * 0.25 ** 2))
    return (detail + color + 0.1) * exposure


def fusion(img, levels=5):
    """
    Blend two versions of the same image and keep the best parts of each:

        Version 1 = gamma corrected  -> good overall brightness
        Version 2 = CLAHE + sharpen  -> good local contrast and detail

    The blend is done on image pyramids (several sizes of the image), which
    avoids visible borders between the two versions.
    """
    versions = [gamma_correction(img), sharpen(clahe(img, 2.0), 0.6)]
    weights = [_weight_map(v) for v in versions]
    total = weights[0] + weights[1] + 1e-6

    result = None
    for version, weight in zip(versions, weights):
        # Gaussian pyramids of the image and of its weight map
        g_img = [version.astype(np.float32)]
        g_wgt = [weight / total]
        for _ in range(levels - 1):
            g_img.append(cv2.pyrDown(g_img[-1]))
            g_wgt.append(cv2.pyrDown(g_wgt[-1]))

        # Laplacian pyramid = the detail that is lost between two levels
        layers = []
        for i in range(levels):
            layer = g_img[i]
            if i < levels - 1:
                size = (layer.shape[1], layer.shape[0])
                layer = layer - cv2.pyrUp(g_img[i + 1], dstsize=size)
            layers.append(layer * g_wgt[i][:, :, None])

        result = layers if result is None else [r + l for r, l in zip(result, layers)]

    # Rebuild the full-size image from the smallest level upwards
    out = result[-1]
    for layer in reversed(result[:-1]):
        out = cv2.pyrUp(out, dstsize=(layer.shape[1], layer.shape[0])) + layer
    return np.clip(out, 0, 255).astype(np.uint8)
