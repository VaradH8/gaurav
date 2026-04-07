"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { heroTextReveal, heroStagger } from "@/lib/animations";
import { HeroDecorations } from "@/components/FloatingShapes";
import { portfolio } from "@/data/portfolio";

function TypeWriter({
  text,
  highlightFrom,
  delay = 0,
}: {
  text: string;
  highlightFrom: number;
  delay?: number;
}) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (displayed >= text.length) return;
      const interval = setInterval(() => {
        setDisplayed((prev) => {
          if (prev >= text.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 150);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [text, delay, displayed]);

  const visible = text.slice(0, displayed);
  const beforeHighlight = visible.slice(0, highlightFrom);
  const highlighted = visible.slice(highlightFrom);

  return (
    <>
      {beforeHighlight}
      {highlighted && <span className="gradient-text">{highlighted}</span>}
    </>
  );
}

export default function Hero() {
  const { name, title, tagline, resumePath } = portfolio.hero;
  const shouldReduceMotion = useReducedMotion();

  const container = shouldReduceMotion ? undefined : heroStagger;
  const item = shouldReduceMotion ? undefined : heroTextReveal;

  return (
    <section className="relative overflow-hidden px-5 py-16 sm:px-6 md:py-28 lg:py-40">
      <HeroDecorations />

      <motion.div
        className="relative mx-auto max-w-3xl text-center"
        variants={container}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate={shouldReduceMotion ? undefined : "visible"}
      >
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-light px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            {title}
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 font-heading text-3xl font-bold tracking-tight text-text sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {shouldReduceMotion ? (
            <>Hi, I&apos;m <span className="gradient-text">{name}</span></>
          ) : (
            <TypeWriter text={`Hi, I'm ${name}`} highlightFrom={8} delay={0.8} />
          )}
          <motion.span
            className="inline-block w-[3px] h-[0.85em] bg-primary ml-1 align-middle"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "loop" as const, ease: "linear" }}
          />
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-6 md:text-lg lg:text-xl"
        >
          {tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
        >
          <a
            href={resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 sm:px-7 sm:py-3.5"
          >
            Download Resume
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </a>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-primary/30 px-5 py-3 text-sm font-semibold text-primary transition-all hover:border-primary hover:bg-primary hover:text-white hover:-translate-y-0.5 active:translate-y-0 sm:px-7 sm:py-3.5"
          >
            Get In Touch
          </button>
        </motion.div>

      </motion.div>
    </section>
  );
}
