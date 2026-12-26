"""
experiments.py
--------------
Three small tests that support the choice of techniques. Each one saves a
labelled picture in comparisons/experiments.

    A. RUOD:      full color correction compared with gentle correction
    B. UTDAC2020: result without dehazing compared with dehazing
    C. UTDAC2020: dehazing after color correction compared with before

Usage:   python experiments.py
"""

import cv2
import numpy as np

import config
import enhancement as en
from main import limit_size, read_image, save_image
from metrics import measure

OUT = config.COMPARISONS_DIR / "experiments"


def load(dataset, name):
    return limit_size(read_image(config.DATASETS_DIR / dataset / f"{name}.jpg"), config.MAX_SIDE)


def save_row(filename, items):
    """Save images side by side with a label above each one."""
    panels = []
    for label, img in items:
        h = round(560 * img.shape[0] / img.shape[1])
        panel = cv2.resize(img, (560, h), interpolation=cv2.INTER_AREA)
        panel = cv2.copyMakeBorder(panel, 40, 5, 5, 5, cv2.BORDER_CONSTANT, value=(255, 255, 255))
        cv2.putText(panel, label, (8, 28), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (60, 40, 20), 2, cv2.LINE_AA)
        panels.append(panel)
        m = measure(img)
        print(f"   {label:<34} local contrast {m['localContrast']:>5}  color cast {m['colorCast']:>5}")
    save_image(OUT / filename, np.hstack(panels))


def main():
    print("A. RUOD color correction strength")
    img = load("dataset-3-RUOD", "007458")
    save_row("A_full_vs_gentle_correction.jpg", [
        ("Original", img),
        ("Full correction", en.color_correction(img, 0.9, 1.0)),
        ("Gentle correction (used)", en.color_correction(img, 0.5, 0.5))])

    print("B. UTDAC2020 with and without dehazing")
    img = load("dataset-2-UTDAC2020", "001413")
    balanced = en.color_correction(img)
    save_row("B_without_vs_with_dehazing.jpg", [
        ("Original", img),
        ("Color + CLAHE only", en.clahe(balanced)),
        ("With dehazing (used)", en.clahe(en.denoise(en.color_correction(en.dehaze(img)))))])

    print("C. UTDAC2020 order of the first two steps")
    save_row("C_order_of_steps.jpg", [
        ("Original", img),
        ("Color, then dehazing", en.dehaze(balanced)),
        ("Dehazing, then color (used)", en.color_correction(en.dehaze(img)))])


if __name__ == "__main__":
    main()
