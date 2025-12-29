import React, { useEffect, useState } from "react";
import TypingEffect from "../components/TypingEffect";
import "../styles/landing.css";
import Hearts from "./Hearts";

const Landing = ({ goToStory, goToGallery, goToPrevious }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    setTimeout(() => setStage(1), 2000); // teddy + title
    setTimeout(() => setStage(2), 4000); // 2nd line
    setTimeout(() => setStage(3), 6500); // buttons
  }, []);

  return (
    <div className="landing-root">

      {/* FIREWORKS */}
       {/* Hearts background */}
      <Hearts />

      {/* TEDDY + TITLE */}
      {stage >= 1 && (
        <div className="title-row">
          <img src="./assets/teddy.png" className="teddy-img" />
          <h1 className="newyear-text">Happy New Year 🎉</h1>
        </div>
      )}

      {/* SECOND LINE WITH TYPING */}
      {stage >= 2 && (
        <div className="subtitle">
          <TypingEffect
            text=" 2026 arrives quietly, after a year that tested us in ways words never could. Even after all the ups and downs of 2025,some feelings never learned how to leave . so wising you a happy new year. Lets pray for a nice year . And wish be together someday soon✨"
            speed={30}
          />
        </div>
      )}

      {/* BUTTONS */}
      {stage >= 3 && (
        <div className="landing-buttons">
          <button className="movie-btn" onClick={goToStory}>Watch Story</button>
          <button className="movie-btn" onClick={goToGallery}>Gallery</button>
          <button className="movie-btn" onClick={goToPrevious}>Previous Years</button>
        </div>
      )}

    </div>
  );
};

export default Landing;
