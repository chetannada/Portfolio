"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiClock, FiMapPin } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/ChetanNada",
    icon: FaGithub,
    hoverClass:
      "hover:border-neutral-700 hover:dark:border-neutral-500 hover:bg-neutral-800 hover:text-white hover:shadow-lg hover:shadow-neutral-800/30 hover:dark:shadow-neutral-600/20",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/chetannada",
    icon: FaLinkedin,
    hoverClass:
      "hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-lg hover:shadow-[#0A66C2]/30",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/chetannada",
    icon: FaXTwitter,
    hoverClass:
      "hover:border-neutral-900 hover:dark:border-neutral-200 hover:bg-neutral-900 hover:dark:bg-white hover:text-white hover:dark:text-neutral-900 hover:shadow-lg hover:shadow-neutral-800/30 hover:dark:shadow-white/20",
  },
];

const ContactInfo = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="flex-1 w-full flex flex-col gap-6"
    >
      <motion.div variants={itemVariants} className="flex items-center gap-3">
        <span className="h-px w-8 bg-secondary" />
        <span className="text-secondary font-semibold tracking-widest uppercase text-xs flex items-center gap-1.5">
          <HiSparkles className="text-sm" />
          Contact Me
        </span>
      </motion.div>

      <motion.div variants={itemVariants} className="flex flex-col gap-3">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-text">
          Let&apos;s{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-purple-500">
            Connect.
          </span>
        </h2>

        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xl">
          I&apos;m currently looking for new full-time job opportunities in
          frontend and full-stack development. If you have an exciting role,
          want to discuss an opening, or just want to say hi, my inbox is always
          open!
        </p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <div className="border-beam inline-block">
          <div className="border-beam-inner inline-flex items-center gap-2.5 px-4 py-2 text-secondary text-[11px] sm:text-xs font-semibold tracking-wide">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
            </span>
            Open to new job opportunities
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl"
      >
        <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card/40 px-4 py-3 backdrop-blur-sm transition-all duration-300 hover:border-secondary/40 hover:bg-card/70">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/10 border border-secondary/20 text-secondary">
            <FiClock size={18} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
              Response Time
            </span>
            <span className="text-xs font-bold text-text">Within 24 Hours</span>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card/40 px-4 py-3 backdrop-blur-sm transition-all duration-300 hover:border-secondary/40 hover:bg-card/70">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/10 border border-secondary/20 text-secondary">
            <FiMapPin size={18} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
              Based In
            </span>
            <span className="text-xs font-bold text-text">India (IST)</span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="flex flex-col gap-3 pt-1">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Find me on
        </span>
        <div className="flex items-center gap-3">
          {socialLinks.map(({ name, href, icon: Icon, hoverClass }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              title={name}
              className={`group relative p-3.5 rounded-xl border border-border/60 bg-card/50 text-neutral-500 dark:text-neutral-400 backdrop-blur-sm transition-all duration-300 hover:scale-110 ${hoverClass}`}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ContactInfo;
