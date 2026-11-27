
const projects = [
  {
    number: "01",
    name: "PROJECT JEEVAN",
    category: "AI / DISASTER TECHNOLOGY",
    description:
      "A disaster prediction and awareness project concept focused on Nepal.",
    tags: ["JavaScript", "Node.js", "AI/ML"],
    status: "IN DEVELOPMENT",
    link: "https://github.com/"
  },
  {
    number: "02",
    name: "STUDENT MANAGEMENT SYSTEM",
    category: "BACKEND DEVELOPMENT",
    description:
      "A collaborative project focused on student management and learning management features.",
    tags: ["Node.js", "Express.js", "MongoDB"],
    status: "LEARNING & BUILDING",
    link: "https://github.com/"
  }
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-header">
        <span className="section-label">02 / SELECTED WORK</span>
        <span className="about-line"></span>
      </div>

      <div className="projects-title">
        <h2>
          THINGS I'VE
          <br />
          BEEN <span>BUILDING.</span>
        </h2>
        <p>Ideas, experiments and projects that turn curiosity into creation.</p>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="project-action">
              <span>{project.status}</span>
              <a href={project.link} target="_blank" rel="noreferrer">
                ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="projects-footer">
        <span>MORE EXPERIMENTS COMING SOON</span>
        <span>BUILD. BREAK. LEARN. REPEAT.</span>
      </div>
    </section>
  );
}

export default Projects;
