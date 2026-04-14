import { useEffect, useMemo, useState } from "react";
import "../styles/LoadingScreen.css";
import catImg from "/images/cat.png";


export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  const loadingMessages = useMemo(
    () => [
      "feeding the cats...",
      "cat is eating tuna...",
      "bribing cat with snacks...",
      "untangling whiskers...",
      "debugging with paws...",
      "warming up the portfolio...",
      "almost there...",
      "ready!"
    ],
    []
  );

  const currentMessage = useMemo(() => {
    if (progress >= 100) return "ready!";
    if (progress < 15) return loadingMessages[0];
    if (progress < 30) return loadingMessages[1];
    if (progress < 45) return loadingMessages[2];
    if (progress < 60) return loadingMessages[3];
    if (progress < 75) return loadingMessages[4];
    if (progress < 90) return loadingMessages[5];
    return loadingMessages[6];
  }, [progress, loadingMessages]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const jump = Math.random() * 2 + 1;
        const next = Math.min(100, p + jump);

        if (next >= 100) {
          clearInterval(interval);
          setReady(true);

          setTimeout(() => {
            onDone();
          }, 700);
        }

        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div className="loading-screen">
      <div className="loading-panel">
        <p className="loading-label">AYA_KARDES_PORTFOLIO.exe</p>

        <h1 className="loading-title">BOOTING PORTFOLIO</h1>

        <p className="loading-status">
          <span className="status-prefix">&gt;</span> {currentMessage}
        </p>

        <div className="retro-bar-shell">
          <div className="retro-bar-track">
            <div
              className="retro-bar-fill"
              style={{ width: `${progress}%` }}
            >
              <div className="bar-scanline"></div>
            </div>

            

            {/* <div 
              className="bar-head"
              style={{ left: `calc(${progress}% - 10px)` }}
            /> */} 

            <img
  src={catImg}
  alt="cat loader"
  className="bar-cat"
  style={{ left: `calc(${progress}% - 28px)` }}
/>
          </div>
        </div>

        <div className="loading-meta">
          <span>{Math.round(progress)}%</span>
          <span>{ready ? "COMPLETE" : "RUNNING..."}</span>
        </div>
      </div>
    </div>
  );
}