import { useState } from "react";
import ComparisonView from "./ComparisonView.jsx";
import { imageUrl } from "../data/imageData.js";

const MODES = [
  { id: "slider", label: "Slider" },
  { id: "side", label: "Side by side" },
  { id: "toggle", label: "On / off" },
];

// Main picture area. "stage" is the step chosen by the user: the original is
// compared with the image as it was after that step.
export default function ImageViewer({ image, stage, onStageChange }) {
  const [mode, setMode] = useState("slider");
  const [showEnhanced, setShowEnhanced] = useState(true);

  const current = image.stages[stage];
  const isLast = stage === image.stages.length - 1;
  const label = isLast ? "Enhanced" : `After ${current.name}`;

  return (
    <div className="viewer">
      <div className="viewer-bar">
        <h3>{image.title}</h3>
        <div className="mode-switch" role="group" aria-label="Comparison view">
          {MODES.map((m) => (
            <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "slider" && (
        <ComparisonView
          key={image.id}
          before={image.original.file}
          after={current.file}
          afterLabel={label}
          alt={image.title}
        />
      )}

      {mode === "side" && (
        <div className="side-by-side">
          <figure>
            <img src={imageUrl(image.original.file)} alt={`${image.title}, original`} />
            <figcaption>Original image</figcaption>
          </figure>
          <figure>
            <img src={imageUrl(current.file)} alt={`${image.title}, ${label}`} />
            <figcaption>{isLast ? "Enhanced image" : label}</figcaption>
          </figure>
        </div>
      )}

      {mode === "toggle" && (
        <div className="toggle-view">
          <img
            src={imageUrl(showEnhanced ? current.file : image.original.file)}
            alt={`${image.title}, ${showEnhanced ? label : "Original"}`}
          />
          <button type="button" className="toggle-button" onClick={() => setShowEnhanced(!showEnhanced)}>
            {showEnhanced ? "Turn enhancement off" : "Turn enhancement on"}
          </button>
        </div>
      )}

      <div className="steps" role="group" aria-label="Processing steps">
        {image.stages.slice(1).map((s, i) => (
          <button key={s.id} type="button" aria-pressed={stage === i + 1} onClick={() => onStageChange(i + 1)}>
            <span className="step-number">{i + 1}</span>
            {s.name}
          </button>
        ))}
      </div>
      <p className="hint">
        The steps run in this order. Choose a step to see the image as it was at that point.
      </p>
    </div>
  );
}
