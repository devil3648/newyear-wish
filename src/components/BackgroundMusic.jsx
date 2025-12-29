import { useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef(null);

  const playAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.4;
    audio.play().catch((err) => console.log("Audio play blocked:", err));
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="../assets/music/background.mp3"
        loop
      />
      {/* Invisible button to enable music */}
      <div
        onClick={playAudio}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 9999,
          cursor: "pointer",
        }}
      />
    </>
  );
}
