export default function Resume({ education = [], experience = [], cvUrl = null }) {
  return (
    <section className="section bg-dark-2" id="resume">
      <div className="container">
        {/* Section Heading */}
        <div className="about-main-heading">
          <span className="about-bg-text" aria-hidden="true">SUMMARY</span>
          <h2 className="about-heading">
            Experience &amp; Education
            <span className="heading-separator-line"></span>
          </h2>
        </div>

        {/* Two-Column Grid: Work Experience & Education */}
        <div className="resume-grid">
          {/* Work Experience Column */}
          <div className="resume-col">
            <div className="resume-col-header">
              <i className="bx bx-briefcase" aria-hidden="true"></i>
              <h3 className="resume-col-title">Work Experience</h3>
            </div>
            {experience.map((item) => (
              <div className="resume-card" key={item.title + item.org}>
                {item.period && (
                  <span className="resume-badge">{item.period}</span>
                )}
                <h4 className="resume-card-title">{item.title}</h4>
                <p className="resume-card-org">
                  {item.org} {item.location && <span className="resume-location">&bull; {item.location}</span>}
                </p>

                {item.points && item.points.length > 0 && (
                  <ul className="resume-points-list">
                    {item.points.map((pt, idx) => (
                      <li key={idx}>
                        <i className="bx bx-chevron-right" aria-hidden="true"></i>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Education Column */}
          <div className="resume-col">
            <div className="resume-col-header">
              <i className="bx bx-book-open" aria-hidden="true"></i>
              <h3 className="resume-col-title">Education</h3>
            </div>
            {education.map((item) => (
              <div className="resume-card" key={item.title + item.org}>
                {item.date && (
                  <span className="resume-badge">{item.date}</span>
                )}
                <h4 className="resume-card-title">{item.title}</h4>
                <p className="resume-card-org">{item.org}</p>
                {item.desc && <p className="resume-card-desc">{item.desc}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Working Download Resume Button */}
        {cvUrl && (
          <div className="resume-cv-wrap">
            <a
              href={cvUrl}
              download="Sulekha_Kumari_Resume.pdf"
              className="skills-cv-btn"
            >
              <i className="bx bx-download" aria-hidden="true"></i> Download Resume
            </a>
          </div>
        )}
      </div>
    </section>
  );
}