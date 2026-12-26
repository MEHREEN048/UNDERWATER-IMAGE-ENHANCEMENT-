import { measurements } from "../data/imageData.js";

// Table that compares the original and enhanced measurements.
export default function Measurements({ before, after }) {
  return (
    <table className="measurements">
      <thead>
        <tr><th scope="col">Measurement</th><th scope="col">Original</th><th scope="col">Enhanced</th></tr>
      </thead>
      <tbody>
        {measurements.map((m) => {
          const improved =
            m.better === "lower" ? after[m.key] < before[m.key]
            : m.better === "higher" ? after[m.key] > before[m.key]
            : false;
          return (
            <tr key={m.key}>
              <th scope="row">{m.label}<small>{m.help}</small></th>
              <td>{before[m.key]}</td>
              <td className={improved ? "improved" : ""}>{after[m.key]}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
