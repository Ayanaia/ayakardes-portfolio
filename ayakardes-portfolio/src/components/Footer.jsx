import PixelBlast from "./PixelBlast";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-bg">
        <PixelBlast
          variant="circle"
          pixelSize={4}
          color="#f1c9fe"
          patternScale={6.5}
          patternDensity={1.5}
          pixelSizeJitter={0.6}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          liquid={false}
          liquidStrength={0.12}
          liquidRadius={1.2}
          liquidWobbleSpeed={5}
          speed={0.5}
          edgeFade={0.2}
          transparent
        />
      </div>

      <div className="footer-overlay" />

      <div className="footer-content">
        <div className="footer-left">
          <h2 className="footer-name">Aya Kardes</h2>
        </div>

        <div className="footer-right">
          <p className="footer-title">Contact</p>

          <div className="footer-links">
  <a
    href="https://www.linkedin.com/in/ayakardes"
    target="_blank"
    rel="noopener noreferrer"
    className="footer-link"
  >
    <img src="/images/linkedin.svg" alt="LinkedIn" />
    <span>LinkedIn</span>
  </a>

  <a
    href="mailto:ayakardes@gmail.com"
    className="footer-link"
  >
    <img src="/images/mail.png" alt="Email" />
    <span>ayakardes@gmail.com</span>
  </a>
</div>
        </div>
      </div>
    </footer>
  );
}
