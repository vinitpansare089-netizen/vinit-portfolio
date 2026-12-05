function ProjectCard({ project, number }) {
  return (
    <article className="project-card">

      {/* Project Number */}
      <div className="project-number">
        {String(number).padStart(2, "0")}
      </div>

      {/* Category */}
      <p className="project-category">
        {project.category}
      </p>

      {/* Title */}
      <h3>{project.title}</h3>

      {/* Description */}
      <p className="project-description">
        {project.description}
      </p>

      {/* Project Highlights */}
      {project.highlights?.length > 0 && (
        <div className="project-highlights">

          <h4>Key Highlights</h4>

          <ul>
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                {highlight}
              </li>
            ))}
          </ul>

        </div>
      )}

      {/* Technology Stack */}
      <div className="tech-list">
        {project.tech.map((technology) => (
          <span key={technology}>
            {technology}
          </span>
        ))}
      </div>

      {/* GitHub Information */}
      <div className="github-meta">

        {project.stars !== undefined && (
          <span>
            &#9733; {project.stars}
          </span>
        )}

        {project.forks !== undefined && (
          <span>
            Forks {project.forks}
          </span>
        )}

        {project.language && (
          <span>
            {project.language}
          </span>
        )}

      </div>

      {/* Project Links */}
      <div className="project-links">

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub &nearr;
        </a>

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.demoLabel || "View Demo"} &nearr;
          </a>
        )}

      </div>

    </article>
  );
}

export default ProjectCard;