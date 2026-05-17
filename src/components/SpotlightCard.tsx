"use client";

import { useState, useRef, type ReactNode, useCallback } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function SpotlightCard({
  children,
  className = "",
  glowColor = "rgba(139,92,246,0.12)",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPos({ x: 0.5, y: 0.5 });
      }}
      className={`relative overflow-hidden transition-shadow duration-300 ${className}`}
      style={{
        boxShadow: hovered
          ? "0 0 24px rgba(139,92,246,0.15), 0 0 1px rgba(139,92,246,0.3)"
          : "0 0 0px rgba(139,92,246,0)",
      }}
    >
      {/* Spotlight glow */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(circle 200px at ${pos.x * 100}% ${pos.y * 100}%, ${glowColor}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
