"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import gsap from "gsap";

export default function BackButton({ href }: { href?: string }) {
  const router = useRouter();
  const btnRef = useRef<HTMLButtonElement>(null);

  const goBack = () => {
    // Animate click
    if (btnRef.current) {
      gsap.to(btnRef.current, {
        scale: 0.9,
        duration: 0.1,
        ease: "power2.in",
        onComplete: () => {
          gsap.to(btnRef.current!, { scale: 1, duration: 0.3, ease: "elastic.out(1,0.5)" });
        },
      });
    }
    if (href) {
      router.push(href);
    } else {
      router.back();
    }
  };

  const onEnter = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      boxShadow: "0 0 16px rgba(139,92,246,0.4)",
      borderColor: "rgba(139,92,246,0.5)",
      duration: 0.25,
    });
  };

  const onLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      boxShadow: "0 0 0px rgba(139,92,246,0)",
      borderColor: "rgba(255,255,255,0.1)",
      duration: 0.25,
    });
  };

  return (
    <button
      ref={btnRef}
      onClick={goBack}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors border border-white/10 rounded-full px-3 py-1.5"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M9 3L5 7l4 4" />
      </svg>
      返回
    </button>
  );
}
