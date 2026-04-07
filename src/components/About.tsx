"use client";

import { motion, useReducedMotion } from "motion/react";
import SectionWrapper from "@/components/SectionWrapper";
import { AboutDecorations } from "@/components/FloatingShapes";
import { fadeInLeft, fadeInRight } from "@/lib/animations";
import { portfolio } from "@/data/portfolio";

export default function About() {
  const { bio, education } = portfolio.about;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative px-5 py-14 sm:px-6 sm:py-16 md:py-24">
      <AboutDecorations />
      <SectionWrapper className="mx-auto max-w-4xl">
        <div className="mb-8 sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            About Me
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-text sm:text-3xl md:text-4xl">
            A little about myself
          </h2>
        </div>

        <div className="flex flex-col items-center gap-6 sm:gap-10 md:flex-row md:items-start">
          {/* Avatar */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInLeft}
            initial={shouldReduceMotion ? undefined : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true }}
            className="relative shrink-0"
          >
            <div className="relative h-32 w-32 overflow-hidden rounded-2xl shadow-xl shadow-primary/20 md:h-40 md:w-40">
              <img
                src="/images/gaurav-avatar.jpg"
                alt="Gaurav Yadav"
                className="h-full w-full object-cover"
              />
              <div className="absolute -bottom-2 -right-2 h-6 w-6 rounded-full border-4 border-background bg-green-400" />
            </div>
            {/* Decorative ring */}
            <div className="absolute -inset-3 rounded-2xl border-2 border-dashed border-primary/15" />
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInRight}
            initial={shouldReduceMotion ? undefined : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true }}
            className="flex-1"
          >
            <p className="text-base leading-relaxed text-muted md:text-lg">
              {bio}
            </p>

            <div className="mt-8 rounded-xl border border-border bg-surface p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary-light text-secondary">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-text">
                    {education.degree}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {education.university}
                  </p>
                  <div className="mt-2 flex gap-3">
                    <span className="inline-flex items-center rounded-md bg-primary-light px-2 py-0.5 text-xs font-medium text-primary">
                      CGPA: {education.cgpa}
                    </span>
                    <span className="inline-flex items-center rounded-md bg-secondary-light px-2 py-0.5 text-xs font-medium text-secondary">
                      {education.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </section>
  );
}
