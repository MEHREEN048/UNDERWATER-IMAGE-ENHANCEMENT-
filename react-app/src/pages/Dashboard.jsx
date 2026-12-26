import { useState } from "react";
import { datasets } from "../data/imageData.js";
import ComparisonView from "../components/ComparisonView.jsx";
import DatasetSelector from "../components/DatasetSelector.jsx";
import ImageSelector from "../components/ImageSelector.jsx";
import ImageViewer from "../components/ImageViewer.jsx";
import Measurements from "../components/Measurements.jsx";
import ResultsSummary from "../components/ResultsSummary.jsx";
import TechniqueInfo from "../components/TechniqueInfo.jsx";

// Image shown at the top of the page
const cover = datasets[1].images.find((i) => i.id === "001711") ?? datasets[1].images[0];
const totalImages = datasets.reduce((sum, d) => sum + d.images.length, 0);

export default function Dashboard() {
  const [datasetKey, setDatasetKey] = useState(datasets[0].key);
  const [imageId, setImageId] = useState(datasets[0].images[0].id);
  const [stage, setStage] = useState(datasets[0].images[0].stages.length - 1);

  const dataset = datasets.find((d) => d.key === datasetKey);
  const image = dataset.images.find((i) => i.id === imageId);

  // A new dataset has different images and steps, so all three states change
  function selectDataset(key) {
    const next = datasets.find((d) => d.key === key);
    setDatasetKey(key);
    setImageId(next.images[0].id);
    setStage(next.images[0].stages.length - 1);
  }

  function selectImage(id) {
    setImageId(id);
    setStage(image.stages.length - 1);
  }

  return (
    <>
      <header className="hero">
        <div className="hero-text">
          <h1>Underwater image enhancement</h1>
          <p>
            Water absorbs red light and scatters the rest, so underwater photos look green, blue and
            foggy. This project corrects {totalImages} real photos from three public datasets with
            Python and OpenCV, using different steps for each dataset.
          </p>
          <a className="button" href="#explore">Explore the images</a>
        </div>
        <ComparisonView before={cover.original.file} after={cover.enhanced.file} alt={cover.title} />
      </header>

      <main>
        <section id="explore">
          <h2>Choose a dataset</h2>
          <DatasetSelector datasets={datasets} selected={datasetKey} onSelect={selectDataset} />

          <div className="dataset-info">
            <div>
              <h3>{dataset.fullName}</h3>
              <p>{dataset.size}. {dataset.images.length} representative images are processed here.{" "}
                <a href={dataset.source} target="_blank" rel="noreferrer">Dataset source</a></p>
            </div>
            <div>
              <h3>Problems found</h3>
              <ul className="problems">{dataset.problems.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>

          <h2>Choose an image</h2>
          <ImageSelector images={dataset.images} selected={imageId} onSelect={selectImage} />

          <div className="workspace">
            <ImageViewer image={image} stage={stage} onStageChange={setStage} />
            <aside className="image-result">
              <h3>Result for this image</h3>
              <p>{image.note}</p>
              {image.limit && <p className="limit">This image shows a limitation of the method.</p>}
              <Measurements before={image.original.metrics} after={image.enhanced.metrics} />
              <p className="file-note">
                File {image.id}.jpg, original size {image.width} x {image.height}
              </p>
            </aside>
          </div>

          <h2>Techniques applied to this image</h2>
          <TechniqueInfo dataset={dataset} image={image} stage={stage} />
        </section>

        <section id="method" className="method">
          <h2>How the images were processed</h2>
          <div className="method-text">
            <p>
              A Python script reads each original image and applies the steps selected for its dataset.
              It saves the image after every step and measures color cast, contrast, brightness and
              sharpness. This page only displays those saved files. No CSS filter is used.
            </p>
            <p>
              Large images are reduced to 1280 pixels on the longest side before processing. The
              original dataset files are never changed.
            </p>
          </div>
        </section>

        <section id="results">
          <h2>Results of all three datasets</h2>
          <p className="intro">Each number is the average of {datasets[0].images.length} images, before and after enhancement.</p>
          <ResultsSummary datasets={datasets} />
        </section>

        <section id="conclusion" className="conclusion">
          <h2>Conclusion</h2>
          <p>
            Color correction gave the biggest improvement in every dataset, because the color cast was
            the main problem. The other steps depend on the water: sharpening for the small UODD
            images, dehazing for murky UTDAC2020 images, and image fusion for the varied RUOD images.
            These methods improve what the camera recorded, but they cannot bring back color or detail
            that never reached it.
          </p>
        </section>
      </main>

      <footer>Underwater Image Enhancement and Web-Based Visualization. University assignment.</footer>
    </>
  );
}
