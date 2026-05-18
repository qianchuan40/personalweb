"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import SpotlightCard from "@/components/SpotlightCard";
import { gsap } from "@/lib/gsap";

const categories = [
  { slug: "english", title: "英语学习", description: "新概念英语系列", count: 4, icon: "📖" },
  { slug: "business", title: "经管", description: "财商与商业思维", count: 3, icon: "💼" },
  { slug: "literature", title: "文学", description: "经典文学作品", count: 2, icon: "📚" },
];

export default function Library() {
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
      className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-5xl"
    >
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">资料库</h1>
      <p className="mt-3 text-muted">PDF 图书资料，按分类整理。</p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div key={c.slug}>
            <Link href={`/library/${c.slug}`} className="block">
              <SpotlightCard className="rounded-2xl border border-border/30 bg-card p-6">
                <span className="text-3xl">{c.icon}</span>
                <h2 className="mt-3 text-lg font-semibold group-hover:text-accent transition-colors">
                  {c.title}
                </h2>
                <p className="mt-1 text-sm text-muted">{c.description}</p>
                <p className="mt-2 text-xs text-muted">{c.count} 本 PDF</p>
              </SpotlightCard>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
