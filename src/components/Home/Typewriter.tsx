"use client";

import TypewriterComponent from "typewriter-effect";

const Typewriter = () => {
  return (
    <TypewriterComponent
      options={{
        strings: [
          "Building responsive, scalable web applications.",
          "Engineering with React.js, Next.js & TypeScript.",
          "Crafting fast, accessible, and maintainable UI experiences.",
          "Exploring AI and building AI-powered products.",
          "Creating open-source projects that developers love.",
          "Mentoring developers and sharing what I learn.",
        ],
        autoStart: true,
        loop: true,
        delay: 40,
        deleteSpeed: 20,
      }}
    />
  );
};

export default Typewriter;
