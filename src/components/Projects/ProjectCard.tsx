"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaCode } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import type { ProjectItem } from "./projectsData";

interface ProjectCardProps {
  project: ProjectItem;
}

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(project.imageUrl) && !imgError;

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur-sm
                 transition-all duration-300 hover:border-secondary/60 hover:shadow-2xl hover:shadow-secondary/10"
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-secondary/8 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative w-full aspect-video overflow-hidden border-b border-border/60 bg-body/60">
        {showImage && project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            onError={() => setImgError(true)}
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative h-full w-full flex flex-col items-center justify-center gap-3 bg-linear-to-br from-secondary/15 via-card to-purple-500/15 p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-secondary/30 bg-secondary/10 text-secondary shadow-inner transition-transform duration-300 group-hover:scale-110">
              <FaCode size={24} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-secondary">
                {project.category}
              </span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
                App Preview Coming Soon
              </span>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/40 to-transparent opacity-60" />

        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold text-white shadow-md shadow-secondary/30">
                <HiSparkles className="text-[11px]" />
                Featured
              </span>
            )}
            <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              {project.category}
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-lg font-bold leading-snug text-text transition-colors duration-300 group-hover:text-secondary">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {project.description}
        </p>

        {project.tagline && (
          <div className="relative border-l-2 border-secondary/50 pl-3.5 py-0.5">
            <p className="text-[11px] sm:text-xs leading-relaxed text-neutral-600 dark:text-neutral-300 font-medium">
              {project.tagline}
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-card/80 px-3 py-1 text-[11px] font-medium text-text
                         transition-colors duration-300 group-hover:border-secondary/40"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border/60 pt-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="group/live relative overflow-hidden inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-xl
                       bg-linear-to-r from-secondary via-amber-500 to-orange-500 px-4 py-2.5 text-xs font-semibold text-white
                       shadow-md shadow-secondary/25 transition-all duration-300
                       hover:scale-[1.02] hover:shadow-lg hover:shadow-secondary/40"
          >
            <span className="pointer-events-none absolute inset-0 bg-linear-to-r from-purple-600 via-secondary to-amber-400 -translate-x-full transition-transform duration-500 ease-out group-hover/live:translate-x-0" />
            <span className="relative z-10 flex items-center gap-2">
              <span>Live Demo</span>
              <FiArrowUpRight className="text-sm transition-transform duration-300 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
            </span>
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group/github relative overflow-hidden inline-flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-xl
                       border border-border bg-card/70 px-4 py-2.5 text-xs font-semibold text-text backdrop-blur-sm
                       transition-all duration-300
                       hover:scale-[1.02] hover:border-secondary/70 hover:text-white hover:shadow-lg hover:shadow-secondary/25"
          >
            <span className="pointer-events-none absolute inset-0 bg-linear-to-r from-secondary via-amber-500 to-purple-600 -translate-x-full transition-transform duration-500 ease-out group-hover/github:translate-x-0" />
            <span className="relative z-10 flex items-center gap-2">
              <FaGithub className="text-sm transition-transform duration-300 group-hover/github:scale-110" />
              <span>GitHub Repo</span>
            </span>
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
