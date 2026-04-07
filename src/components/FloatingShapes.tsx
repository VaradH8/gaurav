"use client";

import { motion, useReducedMotion } from "motion/react";

function Orb({
  size,
  color,
  top,
  left,
  right,
  bottom,
  delay = 0,
  duration = 20,
}: {
  size: number;
  color: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
  duration?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        background: color,
        filter: `blur(${Math.round(size * 0.35)}px)`,
        top,
        left,
        right,
        bottom,
      }}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              y: [0, -30, 18, -22, 0],
              x: [0, 18, -15, 10, 0],
              scale: [1, 1.1, 0.93, 1.06, 1],
            }
      }
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

function GridDots({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`${className}`}
      width="220"
      height="220"
      viewBox="0 0 220 220"
      fill="currentColor"
    >
      {Array.from({ length: 100 }).map((_, i) => (
        <circle
          key={i}
          cx={(i % 10) * 22 + 10}
          cy={Math.floor(i / 10) * 22 + 10}
          r="2"
        />
      ))}
    </svg>
  );
}

function Ring({
  size,
  color,
  strokeWidth = 1.5,
  top,
  left,
  right,
  bottom,
  rotate = 0,
  duration = 60,
}: {
  size: number;
  color: string;
  strokeWidth?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  rotate?: number;
  duration?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="absolute"
      style={{ top, left, right, bottom }}
      animate={
        shouldReduceMotion
          ? undefined
          : { rotate: [rotate, rotate + 360] }
      }
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray="8 6"
        />
      </svg>
    </motion.div>
  );
}

function HexGrid({
  top,
  left,
  right,
  bottom,
  color,
  size = 200,
}: {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  color: string;
  size?: number;
}) {
  return (
    <svg
      className="absolute"
      style={{ top, left, right, bottom }}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      stroke={color}
      strokeWidth="1"
    >
      <path d="M100 10 L160 45 L160 105 L100 140 L40 105 L40 45 Z" />
      <path d="M100 40 L135 60 L135 95 L100 115 L65 95 L65 60 Z" />
      <path d="M100 62 L118 73 L118 92 L100 103 L82 92 L82 73 Z" />
    </svg>
  );
}

function AbstractLine({
  top,
  left,
  right,
  bottom,
  color,
  variant = "wave",
}: {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  color: string;
  variant?: "wave" | "zigzag" | "arc";
}) {
  const paths = {
    wave: "M0 30 Q35 0 70 30 T140 30 T210 30",
    zigzag: "M0 40 L25 8 L50 40 L75 8 L100 40 L125 8 L150 40",
    arc: "M0 60 Q70 -15 140 60 Q210 135 280 60",
  };

  return (
    <svg
      className="absolute"
      style={{ top, left, right, bottom }}
      width="210"
      height="60"
      viewBox="0 0 210 60"
      fill="none"
    >
      <path d={paths[variant]} stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function FloatingTriangle({
  size = 50,
  color,
  top,
  left,
  right,
  bottom,
  delay = 0,
}: {
  size?: number;
  color: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.svg
      className="absolute"
      style={{ top, left, right, bottom }}
      width={size}
      height={size}
      viewBox="0 0 50 50"
      fill="none"
      animate={
        shouldReduceMotion
          ? undefined
          : { rotate: [0, 360], y: [0, -12, 6, -10, 0] }
      }
      transition={{ duration: 28, repeat: Infinity, ease: "linear", delay }}
    >
      <polygon points="25,4 46,44 4,44" stroke={color} strokeWidth="1.5" />
    </motion.svg>
  );
}

function Cross({
  size = 24,
  color,
  top,
  left,
  right,
  bottom,
}: {
  size?: number;
  color: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}) {
  return (
    <svg
      className="absolute"
      style={{ top, left, right, bottom }}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <line x1="12" y1="2" x2="12" y2="22" stroke={color} strokeWidth="2" />
      <line x1="2" y1="12" x2="22" y2="12" stroke={color} strokeWidth="2" />
    </svg>
  );
}

function Diamond({
  size = 18,
  color,
  filled = false,
  top,
  left,
  right,
  bottom,
}: {
  size?: number;
  color: string;
  filled?: boolean;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}) {
  return (
    <svg
      className="absolute"
      style={{ top, left, right, bottom }}
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill={filled ? color : "none"}
    >
      <path d="M9 1L17 9L9 17L1 9Z" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function CircleDot({
  size = 10,
  color,
  top,
  left,
  right,
  bottom,
}: {
  size?: number;
  color: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}) {
  return (
    <div
      className="absolute rounded-full"
      style={{ width: size, height: size, background: color, top, left, right, bottom }}
    />
  );
}

function CircleRing({
  size = 30,
  color,
  top,
  left,
  right,
  bottom,
}: {
  size?: number;
  color: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}) {
  return (
    <svg
      className="absolute"
      style={{ top, left, right, bottom }}
      width={size}
      height={size}
      viewBox="0 0 30 30"
      fill="none"
    >
      <circle cx="15" cy="15" r="12" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

export function HeroDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Orb size={500} color="rgba(249,115,22,0.15)" top="-15%" right="-12%" delay={0} duration={25} />
      <Orb size={420} color="rgba(99,102,241,0.12)" bottom="-12%" left="-12%" delay={3} duration={22} />
      <Orb size={250} color="rgba(249,115,22,0.1)" top="30%" left="0%" delay={5} duration={18} />
      <Orb size={180} color="rgba(99,102,241,0.08)" top="10%" right="20%" delay={7} duration={15} />

      <Ring size={200} color="rgba(249,115,22,0.22)" strokeWidth={2} top="8%" right="5%" rotate={0} duration={50} />
      <Ring size={130} color="rgba(99,102,241,0.18)" strokeWidth={1.5} bottom="12%" left="4%" rotate={45} duration={40} />

      <HexGrid top="15%" right="3%" color="rgba(249,115,22,0.16)" size={180} />
      <HexGrid bottom="8%" left="2%" color="rgba(99,102,241,0.12)" size={150} />

      <FloatingTriangle size={50} color="rgba(249,115,22,0.28)" top="28%" right="12%" delay={0} />
      <FloatingTriangle size={35} color="rgba(99,102,241,0.22)" bottom="22%" left="10%" delay={5} />

      <AbstractLine top="60%" right="0%" color="rgba(249,115,22,0.14)" variant="wave" />
      <AbstractLine bottom="30%" left="0%" color="rgba(99,102,241,0.1)" variant="arc" />

      <Cross size={24} color="rgba(249,115,22,0.35)" top="20%" right="20%" />
      <Cross size={20} color="rgba(99,102,241,0.3)" bottom="32%" left="16%" />
      <Diamond size={18} color="rgba(249,115,22,0.3)" top="42%" right="25%" />
      <Diamond size={14} color="rgba(99,102,241,0.25)" filled top="16%" left="20%" />
      <CircleDot size={10} color="rgba(249,115,22,0.4)" top="28%" left="28%" />
      <CircleDot size={12} color="rgba(99,102,241,0.3)" top="52%" right="18%" />
      <CircleDot size={7} color="rgba(249,115,22,0.35)" bottom="18%" right="30%" />
      <CircleRing size={35} color="rgba(249,115,22,0.25)" top="50%" left="8%" />
      <CircleRing size={25} color="rgba(99,102,241,0.2)" bottom="40%" right="10%" />

      <GridDots className="absolute right-[2%] top-[15%] text-text/[0.1]" />
      <GridDots className="absolute left-[1%] bottom-[10%] text-text/[0.08]" />
    </div>
  );
}

export function AboutDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Orb size={350} color="rgba(99,102,241,0.12)" top="0%" right="-10%" delay={2} duration={20} />
      <Orb size={220} color="rgba(249,115,22,0.1)" bottom="5%" left="-8%" delay={0} duration={18} />

      <Ring size={150} color="rgba(249,115,22,0.18)" strokeWidth={2} top="5%" right="3%" rotate={30} duration={45} />
      <HexGrid bottom="3%" right="1%" color="rgba(99,102,241,0.14)" size={160} />
      <AbstractLine top="10%" right="0%" color="rgba(249,115,22,0.14)" variant="wave" />

      <FloatingTriangle size={42} color="rgba(99,102,241,0.22)" top="15%" right="8%" delay={3} />
      <Cross size={22} color="rgba(249,115,22,0.32)" top="10%" right="16%" />
      <Diamond size={16} color="rgba(99,102,241,0.25)" bottom="20%" right="6%" />
      <Diamond size={12} color="rgba(249,115,22,0.2)" filled top="50%" right="3%" />
      <CircleDot size={10} color="rgba(249,115,22,0.35)" top="35%" right="4%" />
      <CircleDot size={8} color="rgba(99,102,241,0.3)" bottom="12%" right="18%" />
      <CircleRing size={30} color="rgba(99,102,241,0.2)" top="60%" right="10%" />

      <GridDots className="absolute right-[0%] top-[20%] text-text/[0.1]" />
    </div>
  );
}

export function TechStackDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Orb size={400} color="rgba(249,115,22,0.12)" top="-15%" left="-10%" delay={1} duration={22} />
      <Orb size={300} color="rgba(99,102,241,0.1)" bottom="-8%" right="-10%" delay={4} duration={18} />
      <Orb size={180} color="rgba(249,115,22,0.08)" top="45%" right="3%" delay={2} duration={16} />

      <Ring size={140} color="rgba(99,102,241,0.18)" strokeWidth={2} bottom="6%" left="3%" rotate={60} duration={50} />
      <Ring size={100} color="rgba(249,115,22,0.15)" top="8%" right="5%" rotate={20} duration={35} />

      <HexGrid top="3%" left="1%" color="rgba(249,115,22,0.14)" size={170} />
      <HexGrid bottom="5%" right="1%" color="rgba(99,102,241,0.1)" size={120} />
      <AbstractLine bottom="15%" right="0%" color="rgba(99,102,241,0.14)" variant="zigzag" />
      <AbstractLine top="25%" left="0%" color="rgba(249,115,22,0.1)" variant="wave" />

      <FloatingTriangle size={40} color="rgba(249,115,22,0.25)" bottom="12%" right="8%" delay={2} />
      <FloatingTriangle size={28} color="rgba(99,102,241,0.2)" top="20%" left="5%" delay={6} />
      <Cross size={22} color="rgba(99,102,241,0.3)" bottom="28%" left="8%" />
      <Cross size={18} color="rgba(249,115,22,0.28)" top="12%" right="12%" />
      <Diamond size={16} color="rgba(249,115,22,0.28)" top="6%" left="16%" />
      <Diamond size={14} color="rgba(99,102,241,0.22)" filled bottom="18%" right="15%" />
      <CircleDot size={10} color="rgba(99,102,241,0.35)" bottom="15%" left="6%" />
      <CircleDot size={8} color="rgba(249,115,22,0.3)" top="25%" right="2%" />
      <CircleRing size={28} color="rgba(249,115,22,0.22)" top="55%" left="3%" />

      <GridDots className="absolute left-[0%] top-[8%] text-text/[0.1]" />
      <GridDots className="absolute right-[0%] bottom-[3%] text-text/[0.08]" />
    </div>
  );
}

export function ProjectsDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Orb size={450} color="rgba(99,102,241,0.12)" top="-5%" right="-14%" delay={0} duration={24} />
      <Orb size={350} color="rgba(249,115,22,0.1)" bottom="-5%" left="-12%" delay={3} duration={20} />
      <Orb size={200} color="rgba(99,102,241,0.07)" top="35%" left="3%" delay={6} duration={16} />

      <Ring size={180} color="rgba(249,115,22,0.18)" strokeWidth={2} top="5%" left="1%" rotate={15} duration={55} />
      <Ring size={110} color="rgba(99,102,241,0.15)" bottom="8%" right="3%" rotate={75} duration={40} />

      <HexGrid top="3%" right="1%" color="rgba(99,102,241,0.12)" size={190} />
      <HexGrid bottom="5%" left="0%" color="rgba(249,115,22,0.1)" size={140} />
      <AbstractLine top="18%" left="0%" color="rgba(249,115,22,0.12)" variant="arc" />
      <AbstractLine bottom="12%" right="0%" color="rgba(99,102,241,0.1)" variant="wave" />

      <FloatingTriangle size={45} color="rgba(249,115,22,0.25)" top="12%" right="6%" delay={1} />
      <FloatingTriangle size={32} color="rgba(99,102,241,0.2)" bottom="16%" left="6%" delay={4} />
      <Cross size={24} color="rgba(249,115,22,0.32)" top="22%" right="4%" />
      <Cross size={18} color="rgba(99,102,241,0.28)" bottom="30%" left="10%" />
      <Diamond size={18} color="rgba(249,115,22,0.28)" bottom="15%" right="12%" />
      <Diamond size={14} color="rgba(99,102,241,0.22)" filled top="8%" left="12%" />
      <CircleDot size={12} color="rgba(249,115,22,0.4)" top="45%" right="2%" />
      <CircleDot size={9} color="rgba(99,102,241,0.3)" bottom="25%" left="4%" />
      <CircleRing size={35} color="rgba(99,102,241,0.22)" top="30%" left="2%" />
      <CircleRing size={25} color="rgba(249,115,22,0.2)" bottom="35%" right="8%" />

      <GridDots className="absolute right-[0%] bottom-[5%] text-text/[0.1]" />
      <GridDots className="absolute left-[-1%] top-[5%] text-text/[0.08]" />
    </div>
  );
}

export function ContactDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Orb size={400} color="rgba(249,115,22,0.13)" top="-10%" left="-10%" delay={2} duration={20} />
      <Orb size={300} color="rgba(99,102,241,0.1)" bottom="-10%" right="-10%" delay={0} duration={18} />
      <Orb size={180} color="rgba(249,115,22,0.08)" bottom="15%" left="8%" delay={4} duration={15} />

      <Ring size={150} color="rgba(249,115,22,0.18)" strokeWidth={2} bottom="6%" right="4%" rotate={45} duration={45} />
      <Ring size={100} color="rgba(99,102,241,0.15)" top="8%" left="3%" rotate={20} duration={35} />

      <HexGrid top="3%" right="2%" color="rgba(249,115,22,0.14)" size={160} />
      <HexGrid bottom="5%" left="1%" color="rgba(99,102,241,0.1)" size={120} />
      <AbstractLine bottom="8%" left="0%" color="rgba(99,102,241,0.12)" variant="zigzag" />
      <AbstractLine top="15%" right="0%" color="rgba(249,115,22,0.1)" variant="wave" />

      <FloatingTriangle size={38} color="rgba(99,102,241,0.22)" top="12%" right="10%" delay={2} />
      <Cross size={22} color="rgba(99,102,241,0.3)" top="22%" left="6%" />
      <Cross size={18} color="rgba(249,115,22,0.28)" bottom="18%" right="12%" />
      <Diamond size={16} color="rgba(249,115,22,0.28)" top="30%" right="6%" />
      <Diamond size={12} color="rgba(99,102,241,0.22)" filled bottom="30%" left="12%" />
      <CircleDot size={10} color="rgba(99,102,241,0.35)" bottom="25%" left="14%" />
      <CircleDot size={8} color="rgba(249,115,22,0.3)" top="18%" right="22%" />
      <CircleRing size={30} color="rgba(249,115,22,0.22)" top="45%" left="5%" />

      <GridDots className="absolute left-[1%] bottom-[12%] text-text/[0.1]" />
      <GridDots className="absolute right-[1%] top-[8%] text-text/[0.08]" />
    </div>
  );
}
