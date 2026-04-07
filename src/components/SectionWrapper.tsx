"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Variants, HTMLMotionProps } from "motion/react";
import { fadeInUp } from "@/lib/animations";

interface SectionWrapperProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
}

export default function SectionWrapper({
  children,
  variants = fadeInUp,
  className = "",
  ...props
}: SectionWrapperProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className} {...(props as React.HTMLAttributes<HTMLDivElement>)}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={variants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
