import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#whatIdo", label: "What I Do" },
  { href: "#skills", label: "Skills" },
  { href: "#resume", label: "Experience & Education" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({
  name = "Sulekha Kumari",
  cvUrl = `${import.meta.env.BASE_URL}Sulekha_Kumari_Resume.pdf`,
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const headerRef = useRef(null);

  const nameParts = name.trim().split(" ");
  const firstName = nameParts[0] || "Sulekha";
  const lastName = nameParts.slice(1).join(" ") || "Kumari";

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const atBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActive("#contact");
        return;
      }

      const sections = links
        .map((l) => document.querySelector(l.href))
        .filter(Boolean);

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop - 130 <= scrollY) {
          setActive(`#${section.id}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 991) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  const handleNavClick = (href) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <header className="nav" role="banner" ref={headerRef}>
      <div className="nav-row">
        {/* Brand Logo */}
        <a
          href="#top"
          className="nav-mark"
          onClick={() => handleNavClick("#top")}
          aria-label="Sulekha Kumari Home"
        >
          {firstName} <span>{lastName}</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation">
          <ul className="nav-links navbar-nav">
            {links.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  href={link.href}
                  className={`nav-link smooth-scroll ${active === link.href ? "active" : ""}`}
                  aria-current={active === link.href ? "page" : undefined}
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Actions in Header */}
        <div className="nav-actions">
          {cvUrl && (
            <a
              href={cvUrl}
              download="Sulekha_Kumari_Resume.pdf"
              className="btn btn-outline-nav btn-nav-resume"
              aria-label="Download resume PDF"
            >
              <i className="bx bx-download" aria-hidden="true"></i> Resume
            </a>
          )}
          <a
            href="#contact"
            className="btn btn-outline-nav"
            onClick={() => handleNavClick("#contact")}
          >
            Contact
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <i className={`bx ${open ? "bx-x" : "bx-menu"}`} aria-hidden="true"></i>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <nav
        id="mobile-nav"
        className={`nav-mobile ${open ? "open" : ""}`}
        aria-label="Mobile Navigation"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={active === link.href ? "active" : ""}
            onClick={() => handleNavClick(link.href)}
          >
            {link.label}
          </a>
        ))}
        {cvUrl && (
          <a
            href={cvUrl}
            download="Sulekha_Kumari_Resume.pdf"
            className="mobile-cta-link mobile-resume-link"
            onClick={() => setOpen(false)}
          >
            <i className="bx bx-download" aria-hidden="true"></i> Download Resume (PDF)
          </a>
        )}
        <a
          href="#contact"
          className="mobile-cta-link"
          onClick={() => handleNavClick("#contact")}
        >
          Contact Me
        </a>
      </nav>
    </header>
  );
}
