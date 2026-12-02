const pillars = [
  { num: "01", label: "ALWAYS LEARNING" },
  { num: "02", label: "BUILDING IDEAS" },
  { num: "03", label: "THINKING BEYOND" },
];

function About() {
  return (
    <section className="about" id="about">
      <div className="about-header">
        <span className="section-label">01 / ABOUT ME</span>
        <span className="about-line" />
      </div>

      <div className="about-content">
        <div className="about-heading">
          <h2>
            CURIOUS
            <br />
            BY NATURE
          </h2>
        </div>

        <div className="about-description">
          <p className="about-lead">
            I'm Sudarshan — a Computer Engineering student driven by curiosity,
            creativity, and the desire to build meaningful things.
          </p>

          <p>
            Currently pursuing my BE in Computer Engineering at the Institute of
            Engineering, Paschimanchal Campus (WRC), Pokhara, Nepal.
          </p>

          <p>
            My interests lie in software development, problem-solving, and
            emerging technologies. I'm continuously exploring Artificial
            Intelligence and Machine Learning while strengthening my foundations
            in computer science.
          </p>

          <p>
            For me, learning is a continuous process. Every challenge is an
            opportunity to think differently, experiment, and grow.
          </p>
        </div>
      </div>

      <div className="about-bottom">
        {pillars.map((item) => (
          <div key={item.num}>
            <span>{item.num}</span>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;