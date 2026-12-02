export default function Skills({ skillGroups }) {
  return (
    <section className="client" id="client">
      <div className="wrap">
        <span className="label">Skills</span>
        <h2 className="section-heading" style={{ marginTop: 10 }}>Tools I reach for most</h2>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.category}>
              <h3>{group.category}</h3>
              {group.skills.map((skill) => (
                <div className="skill-item" key={skill.name}>
                  <span>{skill.name}</span>
                  <span className="skill-dots" aria-label={`Level ${skill.level} of 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={i < skill.level ? "filled" : ""} />
                    ))}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
