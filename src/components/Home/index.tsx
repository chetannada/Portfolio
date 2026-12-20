"use client";

import ParticlesBackground from "../layout/ParticlesBackground";
import HeroContent from "./HeroContent";
import HeroIllustration from "./HeroIllustration";

const Home = () => {
  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex items-start justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12"
      >
        <ParticlesBackground id="particles-home" />

        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-8 overflow-hidden lg:overflow-visible">
          <HeroContent />

          <HeroIllustration />
        </div>
      </section>
    </>
  );
};

export default Home;
