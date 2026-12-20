"use client";

import ParticlesBackground from "../layout/ParticlesBackground";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center px-16 max-sm:px-4 py-20 overflow-hidden"
    >
      <ParticlesBackground id="particles-contact" />

      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl w-full flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-16">
        <ContactInfo />

        <ContactForm />
      </div>
    </section>
  );
};

export default Contact;
