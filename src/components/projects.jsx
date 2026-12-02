
const projects = [
  {
    number: "01",
    name: "PROJECT JEEVAN",
    category: "AI / DISASTER TECHNOLOGY",
    description:
      "A Nepal-focused disaster awareness platform designed to bring disaster information, interactive mapping and safety resources together",
    tags: ["React", "Node.js", "AI / ML", "Leaflet"],
    status: "IN DEVELOPMENT",
    link: "https://github.com/"
  },
  {
    number: "02",
    name: "STUDENT MANAGEMENT SYSTEM",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A collaborative learning project focused on building student management and learning management features",
    tags: ["JavaScript", "Node.js", "Express.js", "MongoDB"],
    status: "LEARNING & BUILDING",
    link: "https://github.com/Ramu33445"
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
          IDEAS INTO
          <br />
          <span>REALITY</span>
        </h2>

        <p>
          A collection of projects, experiments and ideas
          shaped through curiosity and continuous learning
        </p>
      </div>

      <div className="project-list">

        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <div className="project-number">
              {project.number}
            </div>

            <div className="project-info">

              <span className="project-category">
                {project.category}
              </span>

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

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.name} on GitHub`}
              >
                ↗
              </a>

            </div>

          </article>
        ))}

      </div>

      <div className="projects-footer">
        <span>MORE PROJECTS COMING SOON</span>
        <span>BUILD · EXPERIMENT · EVOLVE</span>
      </div>

    </section>
  );
}

export default Projects;
