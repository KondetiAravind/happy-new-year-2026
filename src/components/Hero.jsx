import "./Hero.css";
import Candle from "./Candle";
import { useEffect, useState } from "react";

export default function Hero() {
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setCelebrate(document.body.classList.contains("celebrate"));
    });

    observer.observe(document.body, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hero">

      {/* 🌸 Falling flowers */}
      {Array.from({ length: 26 }).map((_, i) => (
        <div
          key={i}
          className="flower"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${7 + Math.random() * 6}s`,
            animationDelay: `${Math.random() * 5}s`
          }}
        >
          🌸
        </div>
      ))}

      {/* 🎆 Fireworks AFTER blow */}
      {celebrate &&
        Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            className="firework"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 40}%`
            }}
          />
        ))
      }

      {/* 🎂 Cake */}
      <div className="cake-container">
        <div className="cake-layer top"></div>
        <div className="cake-layer middle"></div>
        <div className="cake-layer bottom"></div>

        <Candle />
      </div>

      {/* 🎉 Text */}
      <div className="text">
        <h1>🎉 HAPPY NEW YEAR 2026 🎉</h1>
        <p>Same legend. New calendar.</p>
        <span>
          May 2026 bring you peace, growth, laughter <br />
          and moments worth remembering ✨
        </span>
      </div>

    </div>
  );
}
