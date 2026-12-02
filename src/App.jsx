import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatIDo from "./components/WhatIDo";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import {
  profile,
  stats,
  whatIdo,
  education,
  experience,
  skillGroups,
  projects,
} from "./data/portfolioData";

export default function App() {
  return (
    <>
      <Navbar name={profile.name} cvUrl={profile.cvUrl} />
      <main id="main-content">
        <Hero profile={profile} />
        <About profile={profile} stats={stats} />
        <WhatIDo whatIdo={whatIdo} />
        <Skills skillGroups={skillGroups} />
        <Resume
          education={education}
          experience={experience}
          cvUrl={profile.cvUrl}
        />
        <Projects projects={projects} />
        <Contact profile={profile} />
      </main>
      <Footer name={profile.name} />
    </>
  );
}
