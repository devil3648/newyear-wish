import React from "react";
import previousPhotos from "../data/previousPhotos";

const PreviousPhotoViewer = ({
  year,
  index,
  goBackToGrid,
  goNext,
  goPrev,
}) => {
  const photos = previousPhotos[year];
  const photo = photos[index];

  return (
    <div style={styles.container}>
      <h2>{year} Memories</h2>

      <img src={photo} alt="" style={styles.image} />

      <div style={styles.controls}>
        <button onClick={goPrev} disabled={index === 0}>
          ⬅ Prev
        </button>

        <button onClick={goBackToGrid}>
          🔙 Back to Gallery
        </button>

        <button
          onClick={goNext}
          disabled={index === photos.length - 1}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    background: "#000",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  image: {
    maxWidth: "95%",
    maxHeight: "70vh",
    objectFit: "contain",
    borderRadius: "12px",
  },
  controls: {
    marginTop: "20px",
    display: "flex",
    gap: "15px",
  },
};

export default PreviousPhotoViewer;
