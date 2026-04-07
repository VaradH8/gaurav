"use client";

export default function DotBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundImage: `radial-gradient(circle, rgba(28,25,23,0.08) 1.2px, transparent 1.2px)`,
        backgroundSize: "28px 28px",
      }}
    />
  );
}
