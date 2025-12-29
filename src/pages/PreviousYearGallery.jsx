import React from "react";
import previousPhotos from "../data/previousPhotos";

const PreviousYearGallery = ({ goBack, openViewer }) => {
  return (
    <div style={styles.container}>
      <h2>🕰 Previous Year Memories</h2>
      <p>Tap a photo to view</p>

      {Object.keys(previousPhotos).map((year) => (
        <div key={year}>
          <h3 style={styles.year}>{year}</h3>

          <div style={styles.grid}>
            {previousPhotos[year].map((src, index) => (
              <div
                key={index}
                style={styles.box}
                onClick={() => openViewer(year, index)}
              >
                <img src={src} alt="" style={styles.img} />
              </div>
            ))}
          </div>
        </div>
      ))}

      <button onClick={goBack} style={styles.backBtn}>⬅ Back</button>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "#000",
    color: "#fff",
    padding: "20px",
  },
  year: {
    marginTop: "30px",
    marginBottom: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "6px",
  },
  box: {
    aspectRatio: "1 / 1",
    background: "#111",
    overflow: "hidden",
    cursor: "pointer",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    background: "#000",
  },
  backBtn: {
    marginTop: "30px",
    padding: "10px 18px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
  },
};

export default PreviousYearGallery;
