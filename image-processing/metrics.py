"""
metrics.py
----------
Simple numbers that describe image quality, used to check the results.
There is no "perfect" clear version of these photos to compare with, so all
of them are no-reference measurements.
"""

import cv2
import numpy as np


def measure(img):
    """Return a dictionary of quality measurements for one BGR image."""
    # Every image is measured at the same width, so results are comparable
    h, w = img.shape[:2]
    small = cv2.resize(img, (400, round(400 * h / w)), interpolation=cv2.INTER_AREA)

    lab = cv2.cvtColor(small.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
    L, a, b = lab[:, :, 0], lab[:, :, 1], lab[:, :, 2]
    gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)

    return {
        # Distance of the average color from neutral gray (0 = no cast)
        "colorCast": round(float(np.hypot(a.mean(), b.mean())), 1),
        # Spread of the lightness values (higher = more contrast)
        "contrast": round(float(L.std()), 1),
        # Average contrast inside small 15x15 windows: how visible the texture is
        "localContrast": round(float(local_contrast(L)), 2),
        # Average lightness: 0 = black, 100 = white
        "brightness": round(float(L.mean()), 1),
        # Variance of the Laplacian (higher = more edges and detail)
        "sharpness": round(float(cv2.Laplacian(gray, cv2.CV_64F).var())),
        # Known underwater quality score (Yang and Sowmya, 2015). It rewards
        # saturated color, so a strong green cast can also score high.
        "uciqe": round(uciqe(L, a, b), 3),
    }


def local_contrast(L, size=15):
    """Mean standard deviation of lightness inside small windows."""
    mean = cv2.blur(L, (size, size))
    mean_sq = cv2.blur(L * L, (size, size))
    return np.sqrt(np.maximum(mean_sq - mean * mean, 0)).mean()


def uciqe(L, a, b):
    """
    UCIQE = 0.4680 * spread of chroma + 0.2745 * contrast of lightness
          + 0.2576 * mean saturation
    All parts are scaled to the range 0-1 first.
    """
    chroma = np.hypot(a, b) / 100
    light = L / 100
    contrast = np.percentile(light, 99) - np.percentile(light, 1)
    saturation = chroma / np.sqrt(chroma ** 2 + light ** 2 + 1e-6)
    return float(0.4680 * chroma.std() + 0.2745 * contrast + 0.2576 * saturation.mean())
