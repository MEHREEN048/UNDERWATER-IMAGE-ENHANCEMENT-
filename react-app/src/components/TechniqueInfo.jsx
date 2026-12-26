// Explains every technique applied to the selected image. The step chosen in
// the viewer is highlighted, and the numbers belong to the selected image.
export default function TechniqueInfo({ dataset, image, stage }) {
  return (
    <ol className="techniques">
      {image.stages.slice(1).map((s, i) => {
        const info = dataset.techniques[s.id];
        const before = image.stages[i].metrics;
        const after = s.metrics;
        return (
          <li key={s.id} className={stage === i + 1 ? "technique active" : "technique"}>
            <h4><span className="step-number">{i + 1}</span>{s.name}</h4>
            <p>{info.description}</p>
            <dl>
              <dt>Problem addressed</dt>
              <dd>{info.problem}</dd>
              <dt>Why it was selected</dt>
              <dd>{info.why}</dd>
              <dt>Result</dt>
              <dd>{info.observation}</dd>
              <dt>In this image</dt>
              <dd>
                Color cast {before.colorCast} to {after.colorCast}, local contrast{" "}
                {before.localContrast} to {after.localContrast}, brightness {before.brightness} to{" "}
                {after.brightness}
              </dd>
            </dl>
          </li>
        );
      })}
    </ol>
  );
}
