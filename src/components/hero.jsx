import { useState } from "react";
import heroImage from "../assets/sudu1.png";

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const closeMenu = () => setMenuOpen(false);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 14;
    const y = ((e.clientY - top) / height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      className="hero hero-editorial"
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <nav className="editorial-nav">
        <a href="#home" className="editorial-brand" onClick={closeMenu}>
          <span>SB</span>
          <strong>SUDARSHAN BARAL</strong>
        </a>

        <button
          className="editorial-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`editorial-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#about" onClick={closeMenu}>ABOUT</a>
          <a href="#projects" onClick={closeMenu}>WORK</a>
          <a href="#skills" onClick={closeMenu}>SKILLS</a>
          <a href="#contact" onClick={closeMenu}>CONTACT</a>
        </div>
      </nav>

      <div className="editorial-meta">
        <span>POKHARA, NEPAL</span>
        <span>BE COMPUTER ENGINEERING · IOE WRC</span>
      </div>

      <div className="editorial-art" aria-hidden="true">
        <span className="art-stripe-one" />
        <span className="art-stripe-two" />
      </div>

      <div className="editorial-heading">
        <span className="editorial-eyebrow">WELCOME TO MY DIGITAL SPACE</span>

        <h1>
          SUDARSHAN
          <br />
          BARAL<span>.</span>
        </h1>

        <p className="editorial-subtitle">
          COMPUTER ENGINEERING STUDENT
          <br />
          DEVELOPER · TECHNOLOGY ENTHUSIAST
        </p>
      </div>

      <div
        className="editorial-portrait"
        style={{
          transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) translateY(${Math.abs(tilt.x) * -0.4}px)`,
        }}
      >
        <img src={heroImage} alt="Sudarshan Baral" />
      </div>

      <div className="editorial-bottom">
        <div className="editorial-intro">
          <span>01 — THE JOURNEY</span>
          <h2>
            BUILDING IDEAS
            <br />
            INTO REALITY
          </h2>
        </div>

        <div className="editorial-socials">
          <a
            href="https://github.com/Ramu33445"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB
          </a>

          <a
            href="https://www.linkedin.com/in/sudarshanbrl/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN
          </a>

          <a href="mailto:baralsudarsan51@gmail.com">EMAIL</a>
        </div>
      </div>

      <div className="editorial-footer">
        <span>BUILD · LEARN · INNOVATE</span>
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}

export default Hero;