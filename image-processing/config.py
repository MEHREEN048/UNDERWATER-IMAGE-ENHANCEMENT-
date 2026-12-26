"""
config.py
---------
Folder locations and the enhancement pipeline chosen for each dataset.
Change the values here to experiment - main.py does not need to be edited.
"""

from pathlib import Path

import enhancement as en

ROOT = Path(__file__).resolve().parent.parent
DATASETS_DIR = ROOT / "datasets"
RESULTS_DIR = ROOT / "enhanced-results"
COMPARISONS_DIR = ROOT / "comparisons"
REACT_IMAGES_DIR = ROOT / "react-app" / "public" / "images"
REACT_DATA_FILE = ROOT / "react-app" / "src" / "data" / "results.json"

# Large images (some are 3840 x 2160) are reduced to this size before
# processing, so that the script is fast and the web page loads quickly.
MAX_SIDE = 1280

# Each step is: (short id, name shown to the user, function, settings)
PIPELINES = {
    # UODD: small, soft images with a green-teal cast and low contrast
    "dataset-1-UODD": [
        ("color", "Color Correction", en.color_correction, {"strength": 0.9, "balance": 1.0}),
        ("clahe", "CLAHE", en.clahe, {"clip_limit": 2.0, "tiles": 8}),
        ("sharpen", "Sharpening", en.sharpen, {"amount": 0.6, "sigma": 1.2}),
    ],
    # UTDAC2020: very green, murky water with strong haze. Dehazing runs first,
    # because the haze itself is green (see experiment C in experiments.py).
    "dataset-2-UTDAC2020": [
        ("dehaze", "Dehazing", en.dehaze, {"omega": 0.75, "t_min": 0.4}),
        ("color", "Color Correction", en.color_correction, {"strength": 0.9, "balance": 1.0}),
        ("denoise", "Denoising", en.denoise, {"diameter": 7, "sigma_color": 25}),
        ("clahe", "CLAHE", en.clahe, {"clip_limit": 2.0, "tiles": 8}),
    ],
    # RUOD: varied scenes, blue cast, uneven light. Gentle color correction
    # is used so that open water stays blue.
    "dataset-3-RUOD": [
        ("color", "Gentle Color Correction", en.color_correction, {"strength": 0.5, "balance": 0.5}),
        ("fusion", "Image Fusion (Gamma + CLAHE)", en.fusion, {"levels": 5}),
    ],
}
