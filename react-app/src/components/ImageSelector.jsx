import { imageUrl } from "../data/imageData.js";

// Row of small original images. Clicking one opens it in the viewer.
export default function ImageSelector({ images, selected, onSelect }) {
  return (
    <div className="image-selector" role="group" aria-label="Choose an image">
      {images.map((img) => (
        <button
          key={img.id}
          type="button"
          className="thumb"
          aria-pressed={img.id === selected}
          onClick={() => onSelect(img.id)}
          title={img.title}
        >
          <img src={imageUrl(img.original.file)} alt={img.title} loading="lazy" />
        </button>
      ))}
    </div>
  );
}
