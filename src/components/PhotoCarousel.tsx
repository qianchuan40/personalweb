"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";

interface Props {
  photos: string[];
}

export default function PhotoCarousel({ photos }: Props) {
  const [active, setActive] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const next = useCallback(() => {
    if (!imgRef.current) return;
    // Fade out current
    gsap.to(imgRef.current, {
      opacity: 0,
      duration: 0.25,
      onComplete: () => {
        setActive((p) => (p + 1) % photos.length);
      },
    });
  }, [photos.length]);

  // Fade in new image
  useEffect(() => {
    if (!imgRef.current) return;
    gsap.fromTo(imgRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35 });
  }, [active]);

  // Auto-advance every 4s
  useEffect(() => {
    if (photos.length <= 1) return;
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [next, photos.length]);

  return (
    <div ref={containerRef} className="relative overflow-hidden rounded-2xl border border-border/40 bg-card aspect-[4/5] sm:aspect-[4/3]">
      <img
        ref={imgRef}
        src={photos[active]}
        alt={`个人照片 ${active + 1}`}
        className="w-full h-full object-cover"
      />
      {/* Dots */}
      {photos.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => { setActive(i); }}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === active ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
