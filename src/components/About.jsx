export default function About({ profile, stats }) {
  return (
    <section className="about section bg-dark-1" id="about">
      <div className="container">
        {/* Section Heading */}
        <div className="about-main-heading">
          <span className="about-bg-text" aria-hidden="true">ABOUT ME</span>
          <h2 className="about-heading">
            Know Me More
            <span className="heading-separator-line"></span>
          </h2>
        </div>

        <div className="about-wrap">
          <div className="about-grid">
            {/* Biography Copy */}
            <div className="about-copy">
              <h3 className="about-title">
                I&apos;m <span>{profile.name},</span> a {profile.role}
              </h3>
              <p>{profile.bioPrimary}</p>
              <p>{profile.bioSecondary}</p>
            </div>

            {/* Factual Professional Details */}
            <div className="about-details">
              <div className="about-row">
                <span className="about-label">Name:</span>
                <span>{profile.name}</span>
              </div>
              <div className="about-row">
                <span className="about-label">Role:</span>
                <span>{profile.role}</span>
              </div>
              <div className="about-row">
                <span className="about-label">Experience:</span>
                <span>{profile.experience}</span>
              </div>
              <div className="about-row">
                <span className="about-label">Company:</span>
                <span>{profile.company}</span>
              </div>
              <div className="about-row">
                <span className="about-label">Location:</span>
                <span>{profile.location}</span>
              </div>
              <div className="about-row">
                <span className="about-label">Email:</span>
                <a href={`mailto:${profile.email}`} className="about-link">
                  {profile.email}
                </a>
              </div>
              <div className="about-row">
                <span className="about-label">Phone:</span>
                <a href={`tel:${profile.phoneRaw}`} className="about-link">
                  {profile.phone}
                </a>
              </div>

              {/* Working Download Resume button */}
              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  download="Sulekha_Kumari_Resume.pdf"
                  className="about-cv-btn"
                >
                  <i className="bx bx-download" aria-hidden="true"></i> Download Resume
                </a>
              )}
            </div>
          </div>

          {/* Factual Highlights Row */}
          {stats && stats.length > 0 && (
            <div className="about-stats">
              {stats.map((s) => (
                <div className="about-stat" key={s.label}>
                  <div className="about-stat-value">{s.value}</div>
                  <div className="about-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
