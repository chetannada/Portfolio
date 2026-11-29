"use client";

import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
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

const AboutContent = () => {
  return (
    <motion.div
      className="flex-1 flex flex-col gap-6"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div variants={itemVariants} className="flex items-center gap-3">
        <span className="h-px w-8 bg-secondary" />
        <span className="text-secondary font-semibold tracking-widest uppercase text-sm flex items-center gap-1.5">
          <HiSparkles className="text-base" />
          About Me
        </span>
      </motion.div>

      <motion.h2
        variants={itemVariants}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
      >
        Frontend Developer
        <br />
        <span className="text-secondary">Powered by AI.</span>
      </motion.h2>

      <motion.div
        variants={itemVariants}
        className="flex flex-wrap items-center gap-2 text-sm"
      >
        {[
          <>
            SDE-II <span className="inline-block -translate-y-0.5">@</span>{" "}
            Careplix
          </>,

          "Frontend Developer",
        ].map((role, i) => (
          <span key={i} className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-secondary/10 border border-secondary/20 text-secondary font-semibold">
              {role}
            </span>
            {i < 2 && (
              <span className="text-neutral-400 dark:text-neutral-600">•</span>
            )}
          </span>
        ))}
      </motion.div>

      <motion.p
        variants={itemVariants}
        className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed"
      >
        SDE-II at Careplix — focused on building responsive, scalable, and
        user-friendly enterprise-grade web applications. I primarily work with{" "}
        <span className="text-text font-semibold">React.js</span>,{" "}
        <span className="text-text font-semibold">Next.js</span>,{" "}
        <span className="text-text font-semibold">TypeScript</span>, and{" "}
        <span className="text-text font-semibold">Redux Toolkit</span>, with a
        strong focus on clean code, performance, and maintainability.
      </motion.p>

      <motion.p
        variants={itemVariants}
        className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed"
      >
        Experience with <span className="text-text font-semibold">Node.js</span>
        , <span className="text-text font-semibold">Express.js</span>,{" "}
        <span className="text-text font-semibold">MongoDB</span>, and{" "}
        <span className="text-text font-semibold">Redis</span> — giving me the
        full-stack context to collaborate effectively and build end-to-end
        features. I care deeply about{" "}
        <span className="text-text font-semibold">90+ Lighthouse scores</span>,
        reusable component architecture, and shipping products that users love.
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="relative pl-4 border-l-2 border-secondary/50"
      >
        <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-secondary/80 animate-pulse" />
        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Recently, I&apos;ve expanded into{" "}
          <span className="text-text font-semibold">
            AI application development
          </span>
          , integrating{" "}
          <span className="text-text font-semibold">
            Large Language Models (LLMs)
          </span>{" "}
          to build intelligent features — from{" "}
          <span className="text-text font-semibold">
            AI-powered text summarization
          </span>{" "}
          and developer tools to workflow automation. I&apos;m excited about the
          intersection of{" "}
          <span className="text-secondary font-semibold">
            Full Stack Engineering + AI
          </span>{" "}
          and love building products that make developers and businesses more
          productive.
        </p>
      </motion.div>

      <motion.p
        variants={itemVariants}
        className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed"
      >
        Beyond code, I&apos;m a{" "}
        <span className="text-text font-semibold">
          Top 1% Mentor on Topmate
        </span>{" "}
        with a project featured on{" "}
        <span className="text-text font-semibold">GitHub Trending</span>,
        passionate about helping developers grow and build great software.
      </motion.p>
    </motion.div>
  );
};

export default AboutContent;
