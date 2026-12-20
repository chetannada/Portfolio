"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import ParticlesBackground from "../layout/ParticlesBackground";
import ProjectCard from "./ProjectCard";
import { projectsData, type ProjectCategory } from "./projectsData";

const categories: ProjectCategory[] = [
  "All",
  "AI & LLMs",
  "Full Stack",
  "Frontend",
  "Backend",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-start justify-center px-16 max-sm:px-4 py-20 overflow-hidden"
    >
      <ParticlesBackground id="particles-projects" />

      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl w-full flex flex-col gap-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col gap-5"
        >
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-secondary" />
            <span className="text-secondary font-semibold tracking-widest uppercase text-xs flex items-center gap-1.5">
              <HiSparkles className="text-sm" />
              Projects
            </span>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <motion.h2
                variants={itemVariants}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight"
              >
                Featured <span className="text-secondary">Projects.</span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed"
              >
                A curated collection of{" "}
                <span className="text-text font-semibold">
                  Frontend, Full-Stack and AI applications
                </span>{" "}
                focused on clean architecture and real-world impact.
              </motion.p>
            </div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold border transition-all duration-300 cursor-pointer
                      ${
                        isActive
                          ? "bg-secondary text-white border-secondary shadow-md shadow-secondary/25"
                          : "border-border bg-card/50 text-neutral-600 dark:text-neutral-400 hover:border-secondary/50 hover:text-text"
                      }`}
                  >
                    {category}
                  </button>
                );
              })}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex justify-center pt-2"
        >
          <a
            href="https://github.com/chetannada"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-xl border border-secondary/30 bg-card/60 px-7 py-3.5
                       text-xs font-semibold text-text backdrop-blur-sm transition-all duration-300
                       hover:border-secondary/60 hover:bg-card/80 hover:shadow-lg hover:shadow-secondary/15 hover:scale-105"
          >
            <FaGithub className="text-base text-secondary" />
            <span>Explore More on GitHub</span>
            <FiArrowUpRight className="text-sm text-secondary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
