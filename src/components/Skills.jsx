export default function Skills({ skillGroups = [] }) {
  return (
    <section className="section bg-dark-1" id="skills">
      <div className="container">
        {/* Section Heading */}
        <div className="about-main-heading">
          <span className="about-bg-text" aria-hidden="true">SKILLS</span>
          <h2 className="about-heading">
            My Expertise
            <span className="heading-separator-line"></span>
          </h2>
        </div>

        {/* Grouped Skills Grid */}
        <div className="skills-category-grid">
          {skillGroups.map((group) => (
            <div className="skill-category-card" key={group.category}>
              <div className="skill-category-header">
                <div className="skill-category-icon">
                  <i className="bx bx-check-shield" aria-hidden="true"></i>
                </div>
                <div>
                  <h3 className="skill-category-title">{group.category}</h3>
                  {group.description && (
                    <p className="skill-category-sub">{group.description}</p>
                  )}
                </div>
              </div>

              <div className="skill-badges-wrap">
                {group.skills.map((skill) => (
                  <span className="skill-badge" key={skill}>
                    <i className="bx bx-check" aria-hidden="true"></i>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
