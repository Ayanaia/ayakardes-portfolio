import { useEffect, useRef } from "react";
import "../styles/MarqueeText.css";

export default function MarqueeText() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const positionRef = useRef(0);
  const velocityRef = useRef(1);
  const animationFrameRef = useRef(null);

  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startPositionRef = useRef(0);
  const groupWidthRef = useRef(0);

  const baseItems = [
    "AYA KARDES",
    "GAME DEVELOPER",
    "UX/UI",
    "FRONTEND",
    "XR/VR WORLDS",
    "GAME DESIGN",
    "3D MODELING & PRINTING",
    "PHOTOGRAPHY"
  ];
  
  // 🔥 duplicate content more
  const items = [...baseItems, ...baseItems, ...baseItems, ...baseItems];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const groups = track.querySelectorAll(".marquee-group");
    if (groups.length < 1) return;

    const measureWidth = () => {
      groupWidthRef.current = groups[0].offsetWidth;
    };

    const updatePosition = () => {
      const width = groupWidthRef.current;
      if (!width) return;

      if (!isDraggingRef.current) {
        const speed = isHoveredRef.current ? 0.3 : velocityRef.current;
        positionRef.current -= speed;
      }

      if (positionRef.current <= -width) {
        positionRef.current += width;
      }

      if (positionRef.current > 0) {
        positionRef.current -= width;
      }

      track.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;
      animationFrameRef.current = requestAnimationFrame(updatePosition);
    };

    measureWidth();
    animationFrameRef.current = requestAnimationFrame(updatePosition);

    const handleResize = () => {
      measureWidth();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    isDraggingRef.current = false;
    if (sectionRef.current) {
      sectionRef.current.classList.remove("dragging");
    }
  };

  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    startPositionRef.current = positionRef.current;

    if (sectionRef.current) {
      sectionRef.current.classList.add("dragging");
    }
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;

    const deltaX = e.clientX - startXRef.current;
    const width = groupWidthRef.current;

    positionRef.current = startPositionRef.current + deltaX;

    if (width) {
      while (positionRef.current <= -width) {
        positionRef.current += width;
      }

      while (positionRef.current > 0) {
        positionRef.current -= width;
      }
    }

    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
    if (sectionRef.current) {
      sectionRef.current.classList.remove("dragging");
    }
  };

  return (
    <section
      ref={sectionRef}
      className="marquee-section"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <div className="marquee-fade marquee-fade-left" />
      <div className="marquee-fade marquee-fade-right" />

      <div ref={trackRef} className="marquee-track">
        <div className="marquee-group">
          {items.map((item, index) => (
            <span key={`group-1-${index}`}>{item} ✦</span>
          ))}
        </div>

        <div className="marquee-group" aria-hidden="true">
          {items.map((item, index) => (
            <span key={`group-2-${index}`}>{item} ✦</span>
          ))}
        </div>
      </div>
    </section>
  );
}