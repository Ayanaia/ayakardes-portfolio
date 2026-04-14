import { useRef, useCallback, useEffect } from "react";
import "../styles/About.css";
import CircularText from "./CircularText";
import "../styles/CircularText.css" 
// ─── BorderGlow (self-contained, no external package needed) ─────────────────
 
function parseHSL(hslStr) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 40, s: 80, l: 80 };
  return {
    h: parseFloat(match[1]),
    s: parseFloat(match[2]),
    l: parseFloat(match[3]),
  };
}
 
function buildGlowVars(glowColor, intensity) {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  const vars = {};
  for (let i = 0; i < opacities.length; i++) {
    vars[`--glow-color${keys[i]}`] = `hsl(${base} / ${Math.min(
      opacities[i] * intensity,
      100
    )}%)`;
  }
  return vars;
}
 
const GRADIENT_POSITIONS = [
  "80% 55%", "69% 34%", "8% 6%",
  "41% 38%", "86% 85%", "82% 18%", "51% 4%",
];
const GRADIENT_KEYS = [
  "--gradient-one", "--gradient-two", "--gradient-three",
  "--gradient-four", "--gradient-five", "--gradient-six", "--gradient-seven",
];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];
 
function buildGradientVars(colors) {
  const vars = {};
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    vars[GRADIENT_KEYS[i]] = `radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`;
  }
  vars["--gradient-base"] = `linear-gradient(${colors[0]} 0 100%)`;
  return vars;
}
 
function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
function easeInCubic(x) { return x * x * x; }
 
function animateValue({ start = 0, end = 100, duration = 1000, delay = 0, ease = easeOutCubic, onUpdate, onEnd }) {
  const t0 = performance.now() + delay;
  function tick() {
    const elapsed = performance.now() - t0;
    const t = Math.min(elapsed / duration, 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  setTimeout(() => requestAnimationFrame(tick), delay);
}
 
function BorderGlowCard({
  className = "",
  children,
  animated = false,
}) {
  const cardRef = useRef(null);
 
  const edgeSensitivity = 30;
  const glowColor = "40 80 80";
  const backgroundColor = "#131011";
  const borderRadius = 28;
  const glowRadius = 40;
  const glowIntensity = 1;
  const coneSpread = 25;
  const colors = ["#c084fc", "#f472b6", "#38bdf8"];
  const fillOpacity = 0.5;
 
  const getCenterOfElement = useCallback((el) => {
    const { width, height } = el.getBoundingClientRect();
    return [width / 2, height / 2];
  }, []);
 
  const getEdgeProximity = useCallback((el, x, y) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    let kx = Infinity;
    let ky = Infinity;
    if (dx !== 0) kx = cx / Math.abs(dx);
    if (dy !== 0) ky = cy / Math.abs(dy);
    return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
  }, [getCenterOfElement]);
 
  const getCursorAngle = useCallback((el, x, y) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    if (dx === 0 && dy === 0) return 0;
    const radians = Math.atan2(dy, dx);
    let degrees = radians * (180 / Math.PI) + 90;
    if (degrees < 0) degrees += 360;
    return degrees;
  }, [getCenterOfElement]);
 
  const handlePointerMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const edge = getEdgeProximity(card, x, y);
    const angle = getCursorAngle(card, x, y);
    card.style.setProperty("--edge-proximity", `${(edge * 100).toFixed(3)}`);
    card.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
  }, [getEdgeProximity, getCursorAngle]);
 
  // Reset proximity on mouse leave so glow fades out properly
  const handlePointerLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--edge-proximity", "0");
  }, []);
 
  useEffect(() => {
    if (!animated || !cardRef.current) return;
    const card = cardRef.current;
    const angleStart = 110;
    const angleEnd = 465;
    card.classList.add("sweep-active");
    card.style.setProperty("--cursor-angle", `${angleStart}deg`);
 
    animateValue({ duration: 500, onUpdate: (v) => card.style.setProperty("--edge-proximity", v) });
    animateValue({
      ease: easeInCubic, duration: 1500, end: 50, onUpdate: (v) => {
        card.style.setProperty("--cursor-angle", `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`);
      }
    });
    animateValue({
      ease: easeOutCubic, delay: 1500, duration: 2250, start: 50, end: 100, onUpdate: (v) => {
        card.style.setProperty("--cursor-angle", `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`);
      }
    });
    animateValue({
      ease: easeInCubic, delay: 2500, duration: 1500, start: 100, end: 0,
      onUpdate: (v) => card.style.setProperty("--edge-proximity", v),
      onEnd: () => card.classList.remove("sweep-active"),
    });
  }, [animated]);
 
  const glowVars = buildGlowVars(glowColor, glowIntensity);
  const gradientVars = buildGradientVars(colors);
 
  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`border-glow-card ${className}`}
      style={{
        "--card-bg": backgroundColor,
        "--edge-sensitivity": edgeSensitivity,
        "--border-radius": `${borderRadius}px`,
        "--glow-padding": `${glowRadius}px`,
        "--cone-spread": coneSpread,
        "--fill-opacity": fillOpacity,
        ...glowVars,
        ...gradientVars,
      }}
    >
      <span className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
}
 
// ─── About page ──────────────────────────────────────────────────────────────
 
export default function About() {
  return (
    <section className="about-page">
      <div className="about-grid">
        <BorderGlowCard className="about-card about-main">
          <div className="about-content">
            
            <p className="about-kicker">Based in Belgium</p>
            <div className="about-title-row">
              <h2 className="about-title">Hi! I'm Aya</h2>
              <CircularText
              text="Aya✦Kardes✦"
              onHover="goBonkers"
              spinDuration={20}
              className="header-circular-brand"
              />
              </div>
          
            <p className="about-text">
            Having grown up across Iraq, Malaysia, China, and the UAE, I’ve always been drawn to structure, planning, and creativity. I love blending technology with art, finding inspiration in the people and things around me, and creating work that feels meaningful. I hope to not only be inspired by others, but to become someone who inspires too.
            </p>
           
            {/* <div className="about-tags">
              <span>UX/UI</span>
              <span>Frontend</span>
              <span>React</span>
              <span>Unity</span>
              <span>XR</span>
              <span>Creative Coding</span>
            </div> */}
          </div>
        </BorderGlowCard>
 
        <BorderGlowCard className="portrait-card">
          <div className="portrait-wrap">
            <p className="mini-label"></p>
            <img
              src="/images/aya-portrait.jpg"
              alt="Portrait of Aya"
              className="portrait-image"
            />
            <div className="portrait-footer">
              <span>Designer + Developer</span>
            </div>
          </div>
        </BorderGlowCard>
 
        <BorderGlowCard className="services-card">
          <div className="card-section">
            <h3 className="card-heading">Services</h3>
            <div className="pill-list">
              <span>UX/UI Design</span>
              <span>Frontend Development</span>
              <span>React Interfaces</span>
              <span>Creative Portfolio Design</span>
              <span>Project Management</span>
              <span>Unity Prototyping</span>
              <span>XR/VR Experiences</span>
              <span>Interaction Design</span>
              <span>User Flows</span>
              <span>Research & Testing</span>
              <span>Design Systems</span>
              <span>Visual Storytelling</span>
            </div>
          </div>
        </BorderGlowCard>
 
        <BorderGlowCard className="tools-card">
          <div className="card-section">
            <h3 className="card-heading">Tools I like</h3>
            <div className="pill-list">
              <span>Figma</span>
              <span>Claude</span>
              <span>Slack</span>
              <span>Mobbin</span>
              <span>Pinterest</span>
              <span>YouTube</span>
              <span>React</span>
              <span>Unity</span>
              <span>Blender</span>
              <span>VS Code</span>
            </div>
          </div>
        </BorderGlowCard>
 
        <BorderGlowCard className="hobbies-card">
          <div className="card-section">
            <h3 className="card-heading">Hobbies</h3>
            <div className="pill-list">
              <span>Reading</span>
              <span>Crafting</span>
              <span>Video Games</span>
              <span>Photography</span>
              <span>3D Printing</span>
              <span>Creative Coding</span>
              <span>Traveling The World</span>
            </div>
          </div>
        </BorderGlowCard>
 
        <BorderGlowCard className="music-card">
          <div className="music-player">
            <div className="music-meta">
              <p className="music-kicker">Favorite lofi</p>
              <h3 className="music-title">Now playing</h3>
              <p className="music-track">Enigma - Sadness</p>
            </div>
            <div className="music-embed">
  <iframe
    width="100%"
    height="100%"
    src="https://www.youtube.com/embed/aes-rm8Jr5I?start=130"
    title="YouTube video player"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  />
</div>
          </div>
        </BorderGlowCard>
      </div>
    </section>
  );
}
