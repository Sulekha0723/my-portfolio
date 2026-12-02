export default function Footer({ name = "Sulekha Kumari" }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section" role="contentinfo">
      <div className="container footer-content">
        <div className="footer-left">
          <p className="footer-copy">
            &copy; {currentYear} <span className="footer-brand">{name}</span>. All rights reserved.
          </p>
          <p className="footer-sub">Front-End Developer &bull; Agilsys Software Labs</p>
        </div>

        <div className="footer-right">
          <a href="#top" className="footer-top-btn" aria-label="Back to top of page">
            <i className="bx bx-up-arrow-alt" aria-hidden="true"></i>
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
