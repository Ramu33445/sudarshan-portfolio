
const skillGroups = [
  {
    number: "01",
    title: "PROGRAMMING LANGUAGES",
    skills: ["JavaScript", "Python", "C", "C++"]
  },
  {
    number: "02",
    title: "FRONTEND ENGINEERING",
    skills: ["HTML", "CSS", "React"]
  },
  {
    number: "03",
    title: "BACKEND ENGINEERING",
    skills: ["Node.js", "Express.js", "REST APIs"]
  },
  {
    number: "04",
    title: "DATABASES & DEVELOPMENT TOOLS",
    skills: ["MongoDB", "Git", "GitHub", "VS Code"]
  },
  {
    number: "05",
    title: "AREAS OF EXPLORATION",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Structures"
    ]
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
          THE TECHNOLOGY
          <br />
          <span>I EXPLORE</span>
        </h2>

        <p>
          Tools, languages and concepts shaping
          my journey as a developer
        </p>
      </div>

      <div className="skills-list">

        {skillGroups.map((group) => (
          <div className="skill-row" key={group.number}>

            <span className="skill-number">
              {group.number}
            </span>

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
