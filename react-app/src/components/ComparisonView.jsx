import { useState } from "react";
import { imageUrl } from "../data/imageData.js";

// Before-and-after slider.
// Both images are placed on top of each other. The top image (before) is cut
// with CSS clip-path at the slider position. An invisible range input covers
// the picture, so mouse, touch and keyboard arrows all work.
export default function ComparisonView({ before, after, beforeLabel = "Original", afterLabel = "Enhanced", alt }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="slider">
      <img src={imageUrl(after)} alt={`${alt}, ${afterLabel}`} draggable="false" />
      <img
        className="slider-before"
        src={imageUrl(before)}
        alt={`${alt}, ${beforeLabel}`}
        draggable="false"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      {position > 14 && <span className="tag tag-left">{beforeLabel}</span>}
      {position < 86 && <span className="tag tag-right">{afterLabel}</span>}
      <input
        type="range"
        min="0"
        max="100"
        step="0.5"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Move to compare the original and enhanced image"
      />
      <span className="slider-line" style={{ left: `${position}%` }} aria-hidden="true">
        <span className="slider-handle">
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </span>
    </div>
  );
}
