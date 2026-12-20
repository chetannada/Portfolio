"use client";

import ParticlesBackground from "../layout/ParticlesBackground";
import AboutContent from "./AboutContent";
import AboutHighlights from "./AboutHighlights";

const About = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-start justify-center px-16 max-sm:px-4 py-20 overflow-hidden"
    >
      <ParticlesBackground id="particles-about" />

      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl w-full flex flex-col lg:flex-row items-start gap-16 lg:gap-20">
        <AboutContent />

        <AboutHighlights />
      </div>
    </section>
  );
};

export default About;
