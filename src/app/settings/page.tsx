"use client";

import { useRef, useEffect, useState } from "react";
import BackButton from "@/components/BackButton";
import { useSettings, accentPresets } from "@/lib/settings-context";
import { gsap } from "@/lib/gsap";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const { settings, setBg, setBlur, setAccent, reset } = useSettings();
  const [photos, setPhotos] = useState<string[]>([]);
  const [blurInput, setBlurInput] = useState(settings.backgroundBlur);
  const sectionRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Fetch gallery photos for background selection
  useEffect(() => {
    fetch("/api/upload")
      .then((r) => r.json())
      .then((data: string[]) => setPhotos(data))
      .catch(() => {});
  }, []);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = sectionRef.current!.children;
      gsap.fromTo(
        els,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleBlurChange = (v: number) => {
    setBlurInput(v);
    setBlur(v);
  };

  const handleReset = () => {
    reset();
    setBlurInput(0);
    gsap.fromTo(sectionRef.current, { opacity: 1 }, { opacity: 0.5, duration: 0.1, yoyo: true, repeat: 1 });
  };

  return (
    <div
      ref={sectionRef}
      className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-3xl"
    >
      <BackButton href="/" />
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">设置</h1>
      <p className="mt-2 text-sm text-muted">个性化你的网站体验。</p>

      {/* Background image */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold">背景图片</h2>
        <p className="text-sm text-muted mt-1">选择图片替换默认极光背景。</p>

        <div className="mt-4 flex gap-3 flex-wrap">
          {/* Default option */}
          <button
            onClick={() => setBg("")}
            className={`w-20 h-20 rounded-xl border-2 overflow-hidden transition-all ${
              !settings.backgroundImage
                ? "border-accent scale-105"
                : "border-border/30 hover:border-accent/40"
            }`}
          >
            <div className="w-full h-full bg-gradient-to-br from-[#050510] via-[#0d0d24] to-[#1a1030] flex items-center justify-center">
              <span className="text-xs text-muted">默认</span>
            </div>
          </button>

          {/* Photo options */}
          {photos.slice(0, 8).map((url) => (
            <button
              key={url}
              onClick={() => setBg(url)}
              className={`w-20 h-20 rounded-xl border-2 overflow-hidden transition-all ${
                settings.backgroundImage === url
                  ? "border-accent scale-105"
                  : "border-border/30 hover:border-accent/40"
              }`}
            >
              <img src={url} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {photos.length === 0 && (
          <p className="text-xs text-muted mt-3">
            还没有照片，先去 <button onClick={() => router.push("/gallery")} className="text-accent hover:underline">照片墙</button> 上传。
          </p>
        )}
      </section>

      {/* Background blur */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold">背景模糊</h2>
        <div className="mt-4 flex items-center gap-4">
          <input
            type="range"
            min="0"
            max="20"
            step="1"
            value={blurInput}
            onChange={(e) => handleBlurChange(parseInt(e.target.value))}
            className="flex-1 accent-accent"
          />
          <span className="text-sm text-muted w-10 text-right">{blurInput}px</span>
        </div>
      </section>

      {/* Accent color */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold">主题色</h2>
        <div className="mt-4 flex gap-3 flex-wrap">
          {accentPresets.map((p) => (
            <button
              key={p.color}
              onClick={() => setAccent(p.color)}
              className={`w-10 h-10 rounded-full transition-all ${
                settings.accentColor === p.color
                  ? "scale-110 ring-2 ring-white/20 ring-offset-2 ring-offset-background"
                  : "hover:scale-105"
              }`}
              style={{ backgroundColor: p.color }}
              title={p.name}
            />
          ))}
        </div>
      </section>

      {/* Reset */}
      <section className="mt-12 pt-8 border-t border-border/30">
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-full border border-border/40 text-sm text-muted hover:text-foreground hover:border-red-500/30 transition-colors"
        >
          恢复默认设置
        </button>
      </section>
    </div>
  );
}
