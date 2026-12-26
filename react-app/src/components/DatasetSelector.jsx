// Three buttons used to choose a dataset. The color strip on each button is
// the real average color of that dataset's images.
export default function DatasetSelector({ datasets, selected, onSelect }) {
  return (
    <div className="dataset-selector" role="group" aria-label="Choose a dataset">
      {datasets.map((d) => (
        <button
          key={d.key}
          type="button"
          className="dataset-button"
          aria-pressed={d.key === selected}
          onClick={() => onSelect(d.key)}
        >
          <span className="water-strip" style={{ background: d.water }} />
          <span className="dataset-text">
            <span className="dataset-number">Dataset {d.number}</span>
            <span className="dataset-name">{d.name}</span>
            <span className="dataset-summary">{d.summary}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
