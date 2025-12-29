import React from "react";
import photos from "../data/photos";

const Gallery = ({ goBack }) => {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📸 Memories</h2>

      <div style={styles.grid}>
        {photos.map((src, i) => (
          <div key={i} style={styles.box}>
            <img src={src} alt="" style={styles.img} />
          </div>
        ))}
      </div>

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
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "6px",
  },
  box: {
    width: "100%",
    aspectRatio: "1 / 1",   // 🔥 Instagram trick
    overflow: "hidden",
    background: "#111",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "contain",  // ❌ no cutting
    background: "#000",
  },
  backBtn: {
    marginTop: "20px",
    padding: "10px 18px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
  },
};

export default Gallery;
