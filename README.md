# Underwater Image Enhancement and Web-Based Visualization

Real photos from three underwater datasets are enhanced with Python and OpenCV.
A React application shows the original and enhanced images with a before/after slider.

## Run the React application

You need [Node.js](https://nodejs.org) 18 or newer. The enhanced images are already
included, so Python is **not** needed just to see the application.

1. Extract the ZIP and open the folder `Underwater-Image-Enhancement` in VS Code.
2. Open a terminal (Terminal > New Terminal) and run:

```
cd react-app
npm install
npm run dev
```

The browser opens by itself. If it does not, open http://localhost:5173.
Press `Ctrl + C` in the terminal to stop the application.

You can also use Terminal > Run Task in VS Code and choose a task.

## Run the image processing again

You need Python 3.9 or newer. Open a second terminal in the project folder:

```
cd image-processing
python -m pip install -r requirements.txt
python main.py
```

On Mac or Linux, write `python3` instead of `python`. The script takes a few seconds
and replaces the old results. If you changed a pipeline in `config.py`, stop the React
application and start it again with `npm run dev`.

Optional scripts:

| Command | What it does |
|---|---|
| `python experiments.py` | Creates the test pictures that support the choice of techniques |
| `python analyze_dataset.py "folder"` | Measures all images of a complete dataset |

## Techniques

| Dataset | Steps, in order |
|---|---|
| 1. UODD | Color correction, CLAHE, sharpening |
| 2. UTDAC2020 | Dehazing, color correction, denoising, CLAHE |
| 3. RUOD | Gentle color correction, image fusion (gamma + CLAHE) |

## Folders

```
image-processing/    Python code
  enhancement.py       the enhancement techniques
  config.py            the steps and settings for each dataset
  metrics.py           quality measurements
  main.py              processes all images
  experiments.py       tests that support the choice of techniques
  analyze_dataset.py   measures a complete dataset
react-app/           React application
  public/images/       images created by main.py for every step
  src/components/      reusable components
  src/data/            image data and explanations
  src/pages/           Dashboard page
datasets/            10 original images of each dataset, and SOURCES.md
enhanced-results/    final enhanced images
comparisons/         labelled before/after pictures
screenshots/         screenshots of the application
report/              Word report and viva guide
```

## Use more images

Copy more `.jpg` or `.png` files into a folder inside `datasets/` and run `python main.py`.
They appear in the application automatically with a general title. To add a title and
observation, edit `react-app/src/data/imageNotes.js`.

See `datasets/SOURCES.md` for the download links of the complete datasets.
