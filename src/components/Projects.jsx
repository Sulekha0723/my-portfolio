import { useState } from "react";

export default function Projects({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Office Projects", "WordPress"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const getDomain = (url) => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "Live Project";
    }
  };

  return (
    <section className="section bg-dark-1" id="projects">
      <div className="container">
        {/* Section Heading */}
        <div className="about-main-heading">
          <span className="about-bg-text" aria-hidden="true">PORTFOLIO</span>
          <h2 className="about-heading">
            Featured Projects
            <span className="heading-separator-line"></span>
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="project-filters" role="tablist" aria-label="Project categories">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              role="tab"
              aria-selected={activeFilter === filter}
              className={`filter-btn ${activeFilter === filter ? "active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
              <span className="filter-count">
                (
                {filter === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === filter).length}
                )
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-card-grid">
          {filteredProjects.map((project) => (
            <article className="project-grid-card" key={project.id || project.title}>
              {/* Screenshot or Clean Fallback */}
              <div className="project-card-image-wrap">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} live website screenshot preview`}
                    loading="lazy"
                    className="project-card-img"
                  />
                ) : (
                  <div className="project-card-fallback-visual">
                    <div className="project-fallback-icon">
                      <i className="bx bxl-wordpress" aria-hidden="true"></i>
                    </div>
                    <div className="project-fallback-domain">
                      {getDomain(project.liveUrl)}
                    </div>
                    <span className="project-fallback-label">Client WordPress Website</span>
                  </div>
                )}
                <div className="project-card-category-badge">
                  {project.category}
                </div>
              </div>

              <div className="project-card-content">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.shortDesc}</p>

                {project.contribution && (
                  <div className="project-card-contrib">
                    <strong>My Contribution:</strong> {project.contribution}
                  </div>
                )}

                {project.tags && project.tags.length > 0 && (
                  <div className="project-card-tags" aria-label="Verified technologies">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-card-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-view-project"
                    aria-label={`View live website for ${project.title} in new tab`}
                  >
                    <span>View Website</span>
                    <i className="bx bx-link-external" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
