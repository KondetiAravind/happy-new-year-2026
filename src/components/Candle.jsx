import { useEffect, useRef, useState } from "react";
import "./Candle.css";

const music = new Audio("/celebrate.mp3");
music.volume = 0.5;
music.loop = true;

export default function Candle() {
  const [blown, setBlown] = useState(false);
  const blowing = useRef(false);

  const celebrate = () => {
    if (blown) return;

    setBlown(true);
    document.body.classList.add("celebrate");
    music.currentTime = 0;
    music.play();

    setTimeout(() => {
      music.pause();
      music.currentTime = 0;
    }, 60000);
  };

  // 🎤 Mic detection
  useEffect(() => {
    let ctx, analyser, mic, data;

    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      ctx = new AudioContext();
      analyser = ctx.createAnalyser();
      mic = ctx.createMediaStreamSource(stream);
      data = new Uint8Array(analyser.frequencyBinCount);

      mic.connect(analyser);

      const listen = () => {
        requestAnimationFrame(listen);
        if (blowing.current || blown) return;

        analyser.getByteFrequencyData(data);
        const volume = data.reduce((a, b) => a + b) / data.length;

        if (volume > 25) {
          blowing.current = true;
          setTimeout(celebrate, 700);
        }
      };

      listen();
    });
  }, [blown]);

  return (
    <div className="candle" onClick={celebrate}>
      {!blown && (
        <>
          {/* 🔥 ALWAYS visible flame */}
          <div className="flame"></div>

          {/* ✨ sparkles */}
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="sparkle">✨</span>
          ))}
        </>
      )}

      {blown && <div className="smoke"></div>}
    </div>
  );
}
