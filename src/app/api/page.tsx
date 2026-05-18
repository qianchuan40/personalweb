"use client";

import { useRef, useEffect } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import { gsap } from "@/lib/gsap";

const formats = [
  { name: "DOCX", desc: "Microsoft Word 文档格式", color: "text-blue-400" },
  { name: "PDF", desc: "便携式文档格式", color: "text-red-400" },
  { name: "JPG", desc: "图片格式导出", color: "text-emerald-400" },
];

export default function ApiPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <div
      ref={sectionRef}
      className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-3xl"
    >
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">API</h1>
      <p className="mt-3 text-muted">
        文章导出 API，支持 Word / PDF / JPG 格式。
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">接口说明</h2>
        <div className="mt-4 p-6 rounded-2xl bg-black/40 border border-border/40 font-mono text-sm leading-relaxed overflow-x-auto">
          <span className="text-emerald-400">GET</span>{" "}
          <span className="text-foreground/80">/api/export?format=</span>
          <span className="text-accent">docx</span>
          <span className="text-foreground/80">|</span>
          <span className="text-accent">pdf</span>
          <span className="text-foreground/80">|</span>
          <span className="text-accent">jpg</span>
          <span className="text-foreground/80">&slug=article-slug</span>
        </div>
        <p className="mt-4 text-sm text-muted">功能开发中，敬请期待。</p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">支持的格式</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {formats.map((f) => (
            <SpotlightCard
              key={f.name}
              className="rounded-2xl border border-border/30 bg-card p-5"
            >
              <span className={`text-lg font-semibold font-mono ${f.color}`}>
                {f.name}
              </span>
              <p className="mt-1 text-sm text-muted">{f.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
}
