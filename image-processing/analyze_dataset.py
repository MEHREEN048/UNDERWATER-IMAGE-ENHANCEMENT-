"""
analyze_dataset.py
------------------
Measures a complete dataset folder. This was used to find the main problems of
each dataset before the techniques were selected.

Usage:   python analyze_dataset.py "path/to/image/folder"
"""

import sys
from collections import Counter
from pathlib import Path

import cv2
import numpy as np

from main import EXTENSIONS, read_image
from metrics import measure


def main(folder):
    files = [p for p in Path(folder).rglob("*") if p.suffix.lower() in EXTENSIONS]
    sizes, bgr, values = Counter(), [], []

    for path in files:
        img = read_image(path)
        if img is None:
            continue
        sizes[f"{img.shape[1]}x{img.shape[0]}"] += 1
        small = cv2.resize(img, (400, round(400 * img.shape[0] / img.shape[1])),
                           interpolation=cv2.INTER_AREA)
        bgr.append(small.reshape(-1, 3).mean(axis=0))
        values.append(measure(small))

    if not values:
        print("No images found in", folder)
        return

    bgr = np.array(bgr)
    b, g, r = bgr.mean(axis=0)
    print("Images measured      :", len(values))
    print("Most common sizes    :", sizes.most_common(4))
    print(f"Average color (RGB)  : {r:.0f}, {g:.0f}, {b:.0f}")
    print(f"Blue is strongest in : {100 * np.mean(bgr.argmax(axis=1) == 0):.0f}% of images")
    print(f"Green is strongest in: {100 * np.mean(bgr.argmax(axis=1) == 1):.0f}% of images")
    for key in ("colorCast", "contrast", "localContrast", "brightness", "sharpness"):
        v = np.array([m[key] for m in values])
        print(f"{key:<21}: average {v.mean():.1f}, middle 80% from "
              f"{np.percentile(v, 10):.1f} to {np.percentile(v, 90):.1f}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(__doc__)
    else:
        main(sys.argv[1])
