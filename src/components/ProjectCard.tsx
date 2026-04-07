"use client";

import { motion, useReducedMotion } from "motion/react";
import { cardHover } from "@/lib/animations";
import type { ProjectData } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="rest"
      whileHover={shouldReduceMotion ? undefined : "hover"}
      animate="rest"
      variants={shouldReduceMotion ? undefined : cardHover}
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/25"
    >
      {/* Top accent line */}
      <div className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-primary to-secondary opacity-60 transition-all group-hover:w-20 group-hover:opacity-100" />

      <h3 className="font-heading text-lg font-bold text-text group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted flex-1">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.techTags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg bg-primary/8 px-2.5 py-1 text-xs font-semibold text-primary/80"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-4 border-t border-border pt-4 text-sm font-medium">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-primary transition-all hover:gap-2.5"
          aria-label={`Live demo of ${project.title}`}
        >
          Live Demo
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-text"
          aria-label={`GitHub repository for ${project.title}`}
        >
          GitHub
          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      </div>
    </motion.div>
  );
}
