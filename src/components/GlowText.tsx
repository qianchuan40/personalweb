"use client";

import { motion } from "framer-motion";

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
  const chars = children.split("");

  return (
    <Tag className={className} aria-label={children}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.4,
            delay: delay + i * 0.03,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
          style={
            glow
              ? {
                  textShadow:
                    "0 0 12px rgba(139,92,246,0.4), 0 0 2px rgba(139,92,246,0.2)",
                }
              : undefined
          }
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </Tag>
  );
}
