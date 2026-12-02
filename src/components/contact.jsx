
function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-header">
        <span className="section-label">04 / GET IN TOUCH</span>
        <span className="about-line"></span>
      </div>

      <div className="contact-main">

        <span className="contact-small">
          HAVE AN IDEA? LET'S CREATE SOMETHING MEANINGFUL
        </span>

        <h2>
          LET'S BUILD
          <br />
          SOMETHING
          <br />
          <span>EXTRAORDINARY</span>
        </h2>

        <p>
          Open to new connections, exciting opportunities
          and collaborations with people who love
          building meaningful things
        </p>

        <a
          href="mailto:baralsudarsan51@gmail.com"
          className="contact-button"
        >
          LET'S TALK ↗
        </a>

      </div>

      <div className="contact-bottom">

        <div className="contact-location">
          <span>LOCATION</span>
          <p>Pokhara, Nepal 🇳🇵</p>
        </div>

        <div className="contact-socials">
          <span>FIND ME ONLINE</span>

          <div>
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
          </div>
        </div>

      </div>

      <footer className="contact-footer">
        <span>© 2026 SUDARSHAN BARAL</span>
        <span>DESIGNED & BUILT WITH CURIOSITY</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>

    </section>
  );
}

export default Contact;
