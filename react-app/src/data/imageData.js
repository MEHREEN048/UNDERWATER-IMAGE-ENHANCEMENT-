// Joins three sources into one list that the components can use:
//   1. results.json  - created by image-processing/main.py (paths + numbers)
//   2. imageNotes.js - title and visual observation of each image
//   3. the text below - dataset information and reasons for each technique

import results from "./results.json";
import { imageNotes } from "./imageNotes.js";

const datasetText = [
  {
    key: "dataset-1-UODD",
    number: 1,
    name: "UODD",
    fullName: "Underwater Object Detection Dataset",
    summary: "Small, soft pictures of sea urchins, sea cucumbers and scallops on a rocky seabed, seen through green-teal water.",
    size: "3,194 images",
    source: "https://github.com/LehiChiang/Underwater-object-detection-dataset",
    water: "#39865c",
    problems: ["Green-teal color cast", "Low contrast", "Soft edges", "Small image size"],
    result: "Color cast is almost fully removed and texture is much clearer. Heavily blurred originals stay blurred.",
    techniques: {
      color: {
        description: "Rebuilds the weak red and blue channels from the green channel, then balances the three averages (Gray World).",
        problem: "Green-teal color cast",
        why: "Red light is absorbed first in water. In our scan of UODD the average red value is only 58, compared with 134 for green.",
        observation: "Gray rocks look gray again, and starfish show their blue and orange colors.",
      },
      clahe: {
        description: "Equalizes the histogram of small tiles of the image, with a limit that stops noise from growing too much.",
        problem: "Low contrast",
        why: "Most UODD pictures use a narrow range of brightness. CLAHE works locally, so dark rocks and bright water are both improved.",
        observation: "Rock texture and urchins separate clearly from the background.",
      },
      sharpen: {
        description: "Subtracts a blurred copy from the image to find the detail, then adds part of that detail back (unsharp mask).",
        problem: "Soft edges and loss of detail",
        why: "Most UODD images are only 400 x 300 pixels and look soft, so edges need extra support.",
        observation: "Urchin spines and rock edges are more defined. Real motion blur is not removed.",
      },
    },
  },
  {
    key: "dataset-2-UTDAC2020",
    number: 2,
    name: "UTDAC2020",
    fullName: "Underwater Target Detection Algorithm Competition 2020",
    summary: "Competition images recorded near the seabed in murky water. They have the strongest green cast and the most haze.",
    size: "6,575 images in the release used here",
    source: "https://github.com/xiaoDetection/Learning-Heavily-Degraded-Prior",
    water: "#429355",
    problems: ["Very strong green cast", "Haze from murky water", "Lowest contrast", "Noise after correction"],
    result: "The biggest visible change of the three datasets. Very hazy distances stay soft, and some dark shadows look slightly red.",
    techniques: {
      dehaze: {
        description: "Estimates how much haze covers each area with the Dark Channel Prior, then subtracts that haze and its color.",
        problem: "Haze and reduced visibility",
        why: "Particles in murky water scatter light like fog. The fog itself is green, so removing it first also removes part of the color cast.",
        observation: "Rocks and shells further away become visible, but the image is still green and darker.",
      },
      color: {
        description: "Rebuilds the weak red and blue channels from the green channel, then balances the three averages (Gray World).",
        problem: "Very strong green cast",
        why: "UTDAC2020 has the strongest cast of the three datasets. In our test, correcting color after dehazing gave more neutral results than before it.",
        observation: "The remaining green disappears. Shells, pebbles and rocks show separate colors.",
      },
      denoise: {
        description: "Averages each pixel with neighbors that have a similar color, so noise is smoothed but edges are kept (bilateral filter).",
        problem: "Noise made stronger by the first two steps",
        why: "Dehazing and color correction multiply weak signals, and noise is multiplied too. It is removed before CLAHE can increase it again.",
        observation: "Plain water areas are smoother. The change is small, but it protects the next step.",
      },
      clahe: {
        description: "Equalizes the histogram of small tiles of the image, with a limit that stops noise from growing too much.",
        problem: "Low contrast",
        why: "This dataset has the lowest contrast. After the haze is gone, CLAHE brings out the texture in every part of the image.",
        observation: "Shells, pebbles and urchins have clear edges.",
      },
    },
  },
  {
    key: "dataset-3-RUOD",
    number: 3,
    name: "RUOD",
    fullName: "Real-World Underwater Object Detection",
    summary: "The most varied dataset: turtles, fish, divers and coral in blue, turquoise and green water, with uneven light.",
    size: "14,000 images",
    source: "https://github.com/dlut-dimt/RUOD",
    water: "#457970",
    problems: ["Blue or turquoise cast", "Uneven illumination", "Dark areas", "Very different scenes"],
    result: "Natural-looking improvement with blue water kept. The method fails on images that contain almost no red light.",
    techniques: {
      color: {
        description: "The same color correction, but at half strength, so the picture moves only part of the way towards neutral.",
        problem: "Blue or turquoise color cast",
        why: "Open water really is blue. Full correction turned the water purple in our tests, so a gentle version is used.",
        observation: "Coral and animals look warmer, while the water stays blue in most images.",
      },
      fusion: {
        description: "Blends two versions of the image: one with gamma correction for brightness, one with CLAHE and sharpening for detail. Each pixel takes more from the better version.",
        problem: "Uneven illumination and dark areas",
        why: "RUOD scenes are very different, so one fixed setting does not suit all. Fusion chooses the best parts for every area of every image.",
        observation: "Dark reefs become brighter and light subjects are not overexposed.",
      },
    },
  },
];

export const datasets = datasetText.map((d) => ({
  ...d,
  averages: results[d.key].averages,
  images: results[d.key].images.map((img) => ({
    ...img,
    title: imageNotes[img.id]?.title ?? `Image ${img.id}`,
    note: imageNotes[img.id]?.note ?? "",
    limit: imageNotes[img.id]?.limit ?? false,
    original: img.stages[0],
    enhanced: img.stages[img.stages.length - 1],
  })),
}));

// Measurements shown in the application
export const measurements = [
  { key: "colorCast", label: "Color cast", help: "Distance from neutral gray. Lower is better.", better: "lower" },
  { key: "localContrast", label: "Local contrast", help: "Contrast inside small areas. Higher shows more texture.", better: "higher" },
  { key: "contrast", label: "Overall contrast", help: "Spread of brightness in the whole image.", better: "higher" },
  { key: "sharpness", label: "Sharpness", help: "Strength of edges. Noise can also raise it.", better: "higher" },
  { key: "brightness", label: "Brightness", help: "0 is black and 100 is white. Around 50 is balanced.", better: null },
];

// Images are in the public folder, so their address starts with the base URL
export const imageUrl = (file) => `${import.meta.env.BASE_URL}${file}`;
