import json
import shutil

import cv2
import numpy as np

import config
from metrics import measure

EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}


def read_image(path):
    """Read an image. This way also works with non-English folder names on Windows."""
    data = np.fromfile(str(path), dtype=np.uint8)
    return cv2.imdecode(data, cv2.IMREAD_COLOR) if data.size else None


def save_image(path, img, quality=92):
    """Save an image as JPG and create the folder if it does not exist."""
    path.parent.mkdir(parents=True, exist_ok=True)
    ok, data = cv2.imencode(".jpg", img, [cv2.IMWRITE_JPEG_QUALITY, quality])
    if not ok:
        raise IOError(f"Could not save {path}")
    data.tofile(str(path))


def limit_size(img, max_side):
    """Make large images smaller. Small images are not changed."""
    scale = max_side / max(img.shape[:2])
    if scale >= 1:
        return img
    return cv2.resize(img, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)


def make_comparison(original, enhanced):
    """Put the original and enhanced images side by side with labels."""
    height = 420
    panels = []
    for img, label in [(original, "ORIGINAL"), (enhanced, "ENHANCED")]:
        scale = height / img.shape[0]
        method = cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC
        panel = cv2.resize(img, (round(img.shape[1] * scale), height), interpolation=method)
        panel = cv2.copyMakeBorder(panel, 44, 6, 6, 6, cv2.BORDER_CONSTANT, value=(255, 255, 255))
        cv2.putText(panel, label, (12, 31), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (60, 40, 20), 2, cv2.LINE_AA)
        panels.append(panel)
    return np.hstack(panels)


def process_image(path, dataset, steps):
    """Enhance one image, save all outputs and return its record for React."""
    original = read_image(path)
    if original is None:
        print(f"  skipped (cannot be read): {path.name}")
        return None

    full_height, full_width = original.shape[:2]
    original = limit_size(original, config.MAX_SIDE)
    name = path.stem
    web = config.REACT_IMAGES_DIR / dataset / name

    # Step 0 is the untouched original
    save_image(web / "0-original.jpg", original)
    stages = [{"id": "original", "name": "Original",
               "file": f"images/{dataset}/{name}/0-original.jpg",
               "metrics": measure(original)}]

    # Apply the techniques one after another
    current = original
    for number, (step_id, step_name, function, settings) in enumerate(steps, start=1):
        current = function(current, **settings)
        save_image(web / f"{number}-{step_id}.jpg", current)
        stages.append({"id": step_id, "name": step_name,
                       "file": f"images/{dataset}/{name}/{number}-{step_id}.jpg",
                       "metrics": measure(current)})

    save_image(config.RESULTS_DIR / dataset / f"{name}_enhanced.jpg", current, 95)
    save_image(config.COMPARISONS_DIR / dataset / f"{name}_comparison.jpg",
               make_comparison(original, current))

    return {"id": name, "width": full_width, "height": full_height, "stages": stages}


def average(images, stage):
    """Average every measurement over all images of a dataset at one stage."""
    keys = images[0]["stages"][stage]["metrics"].keys()
    return {k: round(float(np.mean([i["stages"][stage]["metrics"][k] for i in images])), 3)
            for k in keys}


def main():
    # Remove the old outputs so that deleted images do not stay behind
    for folder in (config.RESULTS_DIR, config.COMPARISONS_DIR, config.REACT_IMAGES_DIR):
        for dataset in config.PIPELINES:
            shutil.rmtree(folder / dataset, ignore_errors=True)

    output = {}
    for dataset, steps in config.PIPELINES.items():
        print(f"\n{dataset}: " + " -> ".join(step[1] for step in steps))
        files = sorted(p for p in (config.DATASETS_DIR / dataset).glob("*")
                       if p.suffix.lower() in EXTENSIONS)
        images = [r for r in (process_image(f, dataset, steps) for f in files) if r]
        if not images:
            print(f"  no images found in {config.DATASETS_DIR / dataset}")
            continue

        output[dataset] = {
            "images": images,
            "averages": [{"name": images[0]["stages"][n]["name"], **average(images, n)}
                         for n in range(len(steps) + 1)],
        }

        before, after = output[dataset]["averages"][0], output[dataset]["averages"][-1]
        print(f"  {len(images)} images enhanced")
        for key in ("colorCast", "contrast", "localContrast", "brightness", "sharpness", "uciqe"):
            print(f"  {key:<14} {before[key]:>9.2f}  ->  {after[key]:>9.2f}")

    config.REACT_DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    config.REACT_DATA_FILE.write_text(json.dumps(output, indent=1), encoding="utf-8")
    print("\nFinished. The React application is ready to show the new results.")


if __name__ == "__main__":
    main()
