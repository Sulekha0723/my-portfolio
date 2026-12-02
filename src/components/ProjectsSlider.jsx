import { useCallback, useEffect, useState } from "react";

export default function ProjectsSlider({ projects }) {
  const [index, setIndex] = useState(0);
  const total = projects.length;

  const goTo = useCallback((i) => setIndex(((i % total) + total) % total), [total]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <div className="projects-head">
          <div>
            <span className="label">Projects</span>
            <h2 className="section-heading" style={{ marginTop: 10 }}>A few things I've built</h2>
          </div>

          <div className="slider-controls">
            <span className="slider-count">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button className="slider-btn" onClick={prev} aria-label="Previous project">‹</button>
            <button className="slider-btn" onClick={next} aria-label="Next project">›</button>
          </div>
        </div>

        <div className="slider-viewport">
          <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {projects.map((project) => (
              <div className="project-slide" key={project.title}>
                <div className="project-card">
                  <div
                    className="project-visual"
                    style={{ background: `linear-gradient(155deg, ${project.gradient[0]}, ${project.gradient[1]})` }}
                  />
                  <div className="project-body">
                    <span className="project-date">{project.date}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>

                    <div className="project-links">
                      <a href={project.live}>View live</a>
                      <a href={project.code}>Source code</a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="slider-dots">
          {projects.map((project, i) => (
            <button
              key={project.title}
              className={i === index ? "active" : ""}
              aria-label={`Go to project ${i + 1}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
