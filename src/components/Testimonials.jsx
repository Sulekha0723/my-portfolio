export default function Testimonials({ testimonials }) {
  return (
    <section className="testimonials" id="testimonials">
      <div className="wrap">
        <span className="label">Client Speak</span>
        <h2 className="section-heading" style={{ marginTop: 10 }}>What people say</h2>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="testimonial-person">
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
                <div className="testimonial-stars" aria-label={`${t.rating} out of 5 stars`}>
                  {"★".repeat(t.rating)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
