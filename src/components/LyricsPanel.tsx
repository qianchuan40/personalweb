"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import type { LyricLine } from "@/lib/music-data";

interface Props {
  lyrics: LyricLine[];
  currentTime: number;
}

export default function LyricsPanel({ lyrics, currentTime }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLParagraphElement>(null);

  // Find current lyric index
  let activeIdx = -1;
  for (let i = lyrics.length - 1; i >= 0; i--) {
    if (currentTime >= lyrics[i].time) {
      activeIdx = i;
      break;
    }
  }

  // Scroll active lyric into view
  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [activeIdx]);

  // Animate line transitions
  useEffect(() => {
    if (!containerRef.current) return;
    const lines = containerRef.current.querySelectorAll<HTMLParagraphElement>("[data-lyric]");
    lines.forEach((el, i) => {
      if (i === activeIdx) {
        gsap.to(el, { scale: 1.08, opacity: 1, color: "#e2e8f0", duration: 0.3 });
      } else if (i === activeIdx - 1 || i === activeIdx + 1) {
        gsap.to(el, { scale: 0.95, opacity: 0.5, color: "#94a3b8", duration: 0.3 });
      } else {
        gsap.to(el, { scale: 0.9, opacity: 0.25, color: "#64748b", duration: 0.3 });
      }
    });
  }, [activeIdx]);

  if (lyrics.length <= 1) {
    return (
      <div className="flex items-center justify-center h-full text-muted text-sm">
        暂无歌词
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full overflow-y-auto py-4 px-4 text-center">
      <div className="flex flex-col gap-4 min-h-full justify-center">
        {lyrics.map((line, i) => (
          <p
            key={i}
            ref={i === activeIdx ? activeRef : undefined}
            data-lyric
            className={`text-sm transition-all duration-300 ${
              i === activeIdx
                ? "text-foreground font-semibold scale-105"
                : i === activeIdx - 1 || i === activeIdx + 1
                ? "text-muted/50"
                : "text-muted/25"
            }`}
          >
            {line.text}
          </p>
        ))}
      </div>
    </div>
  );
}
