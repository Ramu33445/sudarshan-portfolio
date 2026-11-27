
const skillGroups = [
  {
    number: "01",
    title: "PROGRAMMING LANGUAGES",
    skills: ["JavaScript", "Python", "C", "C++"]
  },
  {
    number: "02",
    title: "FRONTEND DEVELOPMENT",
    skills: ["HTML", "CSS", "React"]
  },
  {
    number: "03",
    title: "BACKEND DEVELOPMENT",
    skills: ["Node.js", "Express.js", "REST APIs"]
  },
  {
    number: "04",
    title: "DATABASES & TOOLS",
    skills: ["MongoDB", "Git", "GitHub", "VS Code"]
  },
  {
    number: "05",
    title: "CURRENTLY EXPLORING",
    skills: ["Artificial Intelligence", "Machine Learning", "Data Structures"]
  }
];

function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-header">
        <span className="section-label">03 / MY TOOLKIT</span>
        <span className="about-line"></span>
      </div>

      <div className="skills-title">
        <h2>
          MY TECH
          <br />
          <span>ARSENAL.</span>
        </h2>

        <p>
          Technologies I'm learning, exploring
          and using to turn ideas into reality.
        </p>
      </div>

      <div className="skills-list">
        {skillGroups.map((group) => (
          <div className="skill-row" key={group.number}>

            <span className="skill-number">{group.number}</span>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

          </div>
        ))}
      </div>

      <div className="skills-note">
        <span className="pulse-dot"></span>
        <p>ALWAYS LEARNING · ALWAYS BUILDING</p>
      </div>

    </section>
  );
}

export default Skills;
