const icons = {
  responsive: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  ),
  figma: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
  wordpress: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M8.5 7.5L12 17l2.5-6.5" />
      <path d="M5.5 10.5L8 16.5" />
      <path d="M16 11l2.5-3.5" />
    </svg>
  ),
  layout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  interactivity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  optimization: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 5-5" />
    </svg>
  ),
};

const iconMapping = {
  "Responsive Web Development": "responsive",
  "Design-to-Code Conversion": "figma",
  "WordPress Customization": "wordpress",
  "UI Maintenance & Component Consistency": "layout",
  "Interactive UI Behavior": "interactivity",
  "Cross-Browser & Team Collaboration": "optimization",
};

export default function WhatIDo({ whatIdo = [] }) {
  return (
    <section className="services section bg-dark-2" id="whatIdo">
      <div className="container">
        {/* Section Heading */}
        <div className="about-main-heading">
          <span className="about-bg-text" aria-hidden="true">SERVICES</span>
          <h2 className="about-heading">
            What I Do?
            <span className="heading-separator-line"></span>
          </h2>
        </div>

        <div className="services-grid">
          {whatIdo.map((item) => (
            <div className="service-card" key={item.title}>
              <div className="service-icon bg-dark-1">
                {icons[iconMapping[item.title]] || icons.responsive}
              </div>
              <div className="service-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
