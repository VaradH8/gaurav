"use client";

import { motion, useReducedMotion } from "motion/react";
import SectionWrapper from "@/components/SectionWrapper";
import ProjectCard from "@/components/ProjectCard";
import { ProjectsDecorations } from "@/components/FloatingShapes";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { portfolio } from "@/data/portfolio";

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="relative px-5 py-14 sm:px-6 sm:py-16 md:py-24 overflow-hidden">
      <ProjectsDecorations />

      <SectionWrapper className="relative mx-auto max-w-5xl">
        <div className="mb-8 text-center sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Portfolio
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-text sm:text-3xl md:text-4xl">
            Featured Projects
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted">
            Real-world applications I&apos;ve built from concept to deployment
          </p>
        </div>

        <motion.div
          className="grid gap-4 sm:gap-6 md:grid-cols-3"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial={shouldReduceMotion ? undefined : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, margin: "-50px" }}
        >
          {portfolio.projects.map((project) => (
            <motion.div
              key={project.title}
              variants={shouldReduceMotion ? undefined : staggerItem}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </SectionWrapper>
    </section>
  );
}
