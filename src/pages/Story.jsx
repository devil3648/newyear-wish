import { useEffect, useState } from "react";
import photos from "../data/photos";
import storyMessages from "../data/storyPhotos";

export default function Story({ goBack, goToPrevious }) {
  const [index, setIndex] = useState(0);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (index >= photos.length - 1) {
      setEnded(true); // ✅ STORY FINISHED
      return;
    }

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 3500);

    return () => clearTimeout(timer);
  }, [index]);

  if (!photos[index]) {
    return (
      <h2 style={{ color: "red", textAlign: "center" }}>
        Image not found at index {index}
      </h2>
    );
  }

  return (
    <>
      <style>{`
        .story-container {
          min-height: 100vh;
          width: 100%;
          background: linear-gradient(180deg, #0b0014, #1a002b);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          padding: 20px;
        }

        .story-image {
          width: 380px;
          height: 500px;
          object-fit: contain;
          border-radius: 20px;
          box-shadow: 0 0 30px rgba(255, 182, 193, 0.6);
          animation: fadeIn 1.5s ease;
        }

        .story-text {
          margin-top: 20px;
          font-size: 1.2rem;
          max-width: 80%;
          animation: slideUp 1.2s ease;
        }

        .story-buttons {
          margin-top: 30px;
          display: flex;
          gap: 20px;
        }

        .story-buttons button {
          padding: 10px 18px;
          font-size: 1rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          background: #ff9aa2;
          color: black;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="story-container">
        <img
          src={photos[index]}
          alt={`memory-${index}`}
          className="story-image"
        />

        <p className="story-text">
          {storyMessages[index] || ""}
        </p>

        {/* ✅ BUTTONS ONLY AFTER STORY ENDS */}
        {ended && (
          <div className="story-buttons">
            <button onClick={goBack}>⬅ Back</button>
            <button onClick={goToPrevious}>
              📸 Previous Year Photos
            </button>
          </div>
        )}
      </div>
    </>
  );
}
