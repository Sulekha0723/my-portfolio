export default function Services({ services }) {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <span className="label">What I Do</span>
        <h2 className="section-heading" style={{ marginTop: 10 }}>Where I can help</h2>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
