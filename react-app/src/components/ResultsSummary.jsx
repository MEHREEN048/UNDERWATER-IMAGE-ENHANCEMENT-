// Average results of all images in each dataset.
const change = (a, b, digits) => `${a.toFixed(digits)} to ${b.toFixed(digits)}`;

export default function ResultsSummary({ datasets }) {
  return (
    <div className="table-scroll">
      <table className="results-table">
        <thead>
          <tr>
            <th scope="col">Dataset</th>
            <th scope="col">Techniques, in order</th>
            <th scope="col">Color cast</th>
            <th scope="col">Local contrast</th>
            <th scope="col">Brightness</th>
            <th scope="col">Observation</th>
          </tr>
        </thead>
        <tbody>
          {datasets.map((d) => {
            const a = d.averages[0];
            const b = d.averages[d.averages.length - 1];
            return (
              <tr key={d.key}>
                <th scope="row">{d.name}</th>
                <td>{d.averages.slice(1).map((s) => s.name).join(", ")}</td>
                <td className="num">{change(a.colorCast, b.colorCast, 1)}</td>
                <td className="num">{change(a.localContrast, b.localContrast, 1)}</td>
                <td className="num">{change(a.brightness, b.brightness, 1)}</td>
                <td>{d.result}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
