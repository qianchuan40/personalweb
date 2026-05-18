"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";

interface Props {
  children: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  delay?: number;
  glow?: boolean;
}

export default function GlowText({
  children,
  as: Tag = "span",
  className = "",
  delay = 0,
  glow = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current!.children,
        { opacity: 0, y: 8, filter: "blur(4px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.4,
          stagger: 0.03,
          delay,
          ease: "power3.out",
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [children, delay]);

  const chars = children.split("");
  const glowStyle = glow
    ? {
        textShadow:
          "0 0 12px rgba(139,92,246,0.4), 0 0 2px rgba(139,92,246,0.2)",
      }
    : undefined;

  return (
    <Tag ref={ref as never} className={className} aria-label={children}>
      {chars.map((char, i) => (
        <span key={i} className="inline-block" style={glowStyle}>
          {char === " " ? " " : char}
        </span>
      ))}
    </Tag>
  );
}
