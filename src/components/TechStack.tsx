"use client";

import { motion, useReducedMotion } from "motion/react";
import SectionWrapper from "@/components/SectionWrapper";
import { TechStackDecorations } from "@/components/FloatingShapes";
import { staggerContainer, pillPop } from "@/lib/animations";
import { portfolio } from "@/data/portfolio";

export default function TechStack() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="tech-stack" className="relative px-5 py-14 sm:px-6 sm:py-16 md:py-24 overflow-hidden">
      <TechStackDecorations />

      <SectionWrapper className="mx-auto max-w-4xl">
        <div className="mb-8 text-center sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Skills & Tools
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-text sm:text-3xl md:text-4xl">
            Tech Stack
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted">
            Technologies I use to bring ideas to life
          </p>
        </div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 sm:gap-3"
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial={shouldReduceMotion ? undefined : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, margin: "-50px" }}
        >
          {portfolio.skills.map((skill) => (
            <motion.span
              key={skill}
              variants={shouldReduceMotion ? undefined : pillPop}
              whileHover={shouldReduceMotion ? undefined : {
                scale: 1.08,
                y: -3,
                transition: { type: "spring", stiffness: 400, damping: 15 }
              }}
              className="cursor-default rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text shadow-sm transition-colors hover:border-primary hover:text-primary hover:shadow-md hover:shadow-primary/5 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </SectionWrapper>
    </section>
  );
}
