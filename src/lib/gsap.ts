"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── Easing ──
export const ease = {
  out: "power3.out",
  inOut: "power2.inOut",
  elastic: "elastic.out(1,0.5)",
  back: "back.out(1.4)",
  soft: "power2.out",
};

// ── Reduced motion ──
const prefersReducedMotion = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export const reducedDuration = (dur: number) =>
  prefersReducedMotion() ? 0.01 : dur;

// ── Shared GSAP config helpers ──
export const fadeUpScroll = (
  target: gsap.DOMTarget,
  delay: number = 0
): gsap.core.Tween => {
  return gsap.fromTo(
    target,
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: reducedDuration(0.6),
      delay,
      ease: ease.out,
      scrollTrigger: {
        trigger: target as Element,
        start: "top 88%",
        toggleActions: "play none none none",
      },
    }
  );
};

export const staggerFadeIn = (
  targets: gsap.DOMTarget,
  stagger: number = 0.08
): gsap.core.Tween => {
  return gsap.fromTo(
    targets,
    { y: 20, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: reducedDuration(0.5),
      stagger,
      ease: ease.out,
    }
  );
};

export { gsap, ScrollTrigger };
