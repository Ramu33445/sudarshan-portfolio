
import { useState } from "react";
import heroImage from "../assets/sudu1.png";

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <section className="hero" id="home">

      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="logo">SB</span>
          <span>Sudarshan Baral</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>

      <div className="hero-top">
        <span>● COMPUTER ENGINEERING STUDENT — IOE WRC</span>
        <span>BUILD · LEARN · INNOVATE</span>
      </div>

      <div className="hero-name">
        <h1>
          SUDARSHAN
          <br />
          BARAL
        </h1>
      </div>

      <img
        src={heroImage}
        alt="Portrait of Sudarshan Baral"
        className="hero-image"
      />

      <div className="hero-intro">
        <p className="hero-tagline">
          Turning ideas
          <br />
          into <span>reality</span>
        </p>

        <p className="hero-description">
          Computer Engineering Student
          <br />
          Developer | Technology Enthusiast
          <br />
          Based in Nepal, building for the future
        </p>

        <div className="socials">
          <a
            href="https://github.com/Ramu33445"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/sudarshanbrl/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="mailto:baralsudarsan51@gmail.com">
            Email ↗
          </a>
        </div>
      </div>

      <div className="explore-panel">
        <span>● CURRENTLY EXPLORING</span>
        <p>Software Engineering / AI / ML</p>
      </div>

      <footer className="hero-footer">
        <span>BASED IN NEPAL 🇳🇵</span>
        <span>BE COMPUTER ENGINEERING — IOE WRC</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </footer>

    </section>
  );
}

export default Hero;
