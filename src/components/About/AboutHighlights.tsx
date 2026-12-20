"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaStar,
  FaCodeBranch,
  FaUsers,
  FaRobot,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

const stats = [
  { icon: <FaStar size={18} />, value: "2,000+", label: "GitHub Stars" },
  { icon: <FaCodeBranch size={18} />, value: "1,000+", label: "Forks" },
  { icon: <FaUsers size={18} />, value: "500+", label: "Devs Mentored" },
  {
    icon: <FaGithub size={18} />,
    value: "Top 200",
    label: "India Contributors",
  },
];

const techStack = [
  // Frontend Core
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Redux Toolkit",
  "Tailwind CSS",
  "Material UI",
  // Backend & DB
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redis",
  "REST APIs",
  // Testing & Tools
  "Jest",
  "React Testing Library",
  "Git",
  // AI
  "Gemini API",
  "LLM Integration",
  "Prompt Engineering",
];

const highlights = [
  {
    emoji: "⚡",
    title: "Frontend Developer — SDE-II",
    description:
      "Building responsive, scalable, enterprise-grade web apps at Careplix with React.js, Next.js & TypeScript",
    isAI: false,
  },
  {
    emoji: "🏆",
    title: "GitHub Trending",
    description:
      "Namaste React — 2,000+ Stars, 1,000+ Forks, featured on GitHub Trending & Top 200 GitHub Contributor in India",
    isAI: false,
  },
  {
    emoji: "🤖",
    title: "AI Application Developer",
    description:
      "Exploring Generative AI, LLMs, RAG & AI Agents — integrating Gemini API into practical frontend applications",
    isAI: true,
  },
  {
    emoji: "🎯",
    title: "Top 1% Mentor",
    description:
      "Recognized on Topmate for frontend engineering & career mentoring, 600+ DSA problems solved",
    isAI: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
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

const pillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

const AboutHighlights = () => {
  return (
    <motion.div
      className="flex-1 flex flex-col gap-6"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div variants={cardVariants} className="flex justify-center">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-br from-purple-500/10 via-secondary/10 to-blue-500/10 border border-secondary/20">
          <FaRobot className="text-secondary text-xs" />
          <span className="text-[11px] font-semibold text-secondary tracking-wider uppercase">
            Frontend Dev + AI
          </span>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="grid grid-cols-2 gap-3"
      >
        {stats.map(({ icon, value, label }) => (
          <motion.div
            key={label}
            variants={cardVariants}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card/50 backdrop-blur-sm p-4
                       hover:border-secondary/50 transition-all duration-300 cursor-default"
          >
            <div className="absolute inset-0 bg-linear-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10 flex flex-col gap-1">
              <span className="text-secondary">{icon}</span>
              <span className="text-lg sm:text-xl font-bold text-text">
                {value}
              </span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">
                {label}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={containerVariants} className="flex flex-col gap-3">
        {highlights.map(({ emoji, title, description, isAI }) => (
          <motion.div
            key={title}
            variants={cardVariants}
            whileHover={{ x: 4 }}
            className={`group flex items-start gap-3 rounded-xl border backdrop-blur-sm p-4
                       transition-all duration-300 cursor-default
                       ${
                         isAI
                           ? "border-secondary/30 bg-secondary/5 hover:border-secondary/60"
                           : "border-border bg-card/30 hover:border-secondary/40"
                       }`}
          >
            <span className="text-lg mt-0.5 group-hover:scale-110 transition-transform duration-300">
              {emoji}
            </span>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-text flex items-center gap-1.5">
                {title}
                {isAI && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-secondary/15 text-secondary uppercase tracking-wider">
                    New
                  </span>
                )}
              </span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed mt-0.5">
                {description}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="mt-2">
        <p className="text-xs font-semibold tracking-wider uppercase text-neutral-500 dark:text-neutral-500 mb-3 flex items-center gap-2">
          <HiSparkles className="text-secondary text-sm" />
          Core Technologies
        </p>
        <motion.div
          className="flex flex-wrap gap-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {techStack.map((tech) => {
            const isAI = [
              "Gemini API",
              "LLM Integration",
              "Prompt Engineering",
            ].includes(tech);
            return (
              <motion.span
                key={tech}
                variants={pillVariants}
                whileHover={{ scale: 1.05, y: -2 }}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-full border cursor-default transition-colors duration-300
                        ${
                          isAI
                            ? "border-secondary/50 bg-secondary/10 text-secondary hover:bg-secondary/20"
                            : "border-border bg-card text-text hover:border-secondary hover:text-secondary"
                        }`}
              >
                {isAI && <HiSparkles className="inline mr-1 text-xs" />}
                {tech}
              </motion.span>
            );
          })}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default AboutHighlights;
