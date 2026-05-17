import type { Variants } from "framer-motion";

// Easing curves inspired by Apple's Core Animation
export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.42, 0, 0.58, 1] as const,
  spring: { type: "spring" as const, stiffness: 380, damping: 28 },
};

// Shared variants that respect prefers-reduced-motion
// When reduced motion is preferred, animations are instant (no movement)

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: "var(--anim-distance, 16px)" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: ease.out },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: ease.out },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: ease.out },
  },
};

export const stagger = (delay = 0.08): Variants => ({
  visible: {
    transition: { staggerChildren: delay, delayChildren: 0.1 },
  },
});
