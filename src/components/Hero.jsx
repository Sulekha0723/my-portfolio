import { useEffect, useState } from "react";

export default function Hero({ profile }) {
  const roles =
    profile.roles && profile.roles.length ? profile.roles : [profile.role];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | pausing | deleting

  useEffect(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDisplayText(roles[0]);
      return;
    }

    const current = roles[roleIndex];
    let timeout;

    if (phase === "typing") {
      if (displayText.length < current.length) {
        timeout = setTimeout(
          () => setDisplayText(current.slice(0, displayText.length + 1)),
          65
        );
      } else {
        timeout = setTimeout(() => setPhase("pausing"), 1500);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 600);
    } else if (phase === "deleting") {
      if (displayText.length > 0) {
        timeout = setTimeout(
          () => setDisplayText(current.slice(0, displayText.length - 1)),
          35
        );
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, phase, roleIndex, roles]);

  return (
    <section className="hero" id="top">
      <div className="hero-overlay" aria-hidden="true" />
      <div className="wrap hero-row">
        <span className="hero-kicker">Welcome, I&apos;m</span>
        <h1 className="hero-name">{profile.name}</h1>
        <div className="hero-role-wrapper">
          <span className="hero-role-prefix">I am a </span>
          <span className="hero-typewriter">{displayText}</span>
          <span className="hero-caret" aria-hidden="true" />
        </div>
        <p className="hero-pitch">{profile.intro}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              download="Sulekha_Kumari_Resume.pdf"
              className="btn btn-resume-hero"
            >
              <i className="bx bx-download" aria-hidden="true"></i> Download Resume
            </a>
          )}
          <a href="#contact" className="btn btn-secondary-hero">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
