"use client";

import { useRef, useEffect } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import ParticleGrid from "@/components/ParticleGrid";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const projects = [
  {
    title: "meteo",
    icon: "🌤️",
    tagline: "校园气象物联网监测系统",
    description:
      "基于 uni-app 的前端应用，配合 ESP32 硬件采集节点，通过 Node.js/WebSocket 实现实时数据传输，MySQL 存储历史记录，Python Flask 提供查询 API，ECharts 完成数据可视化。",
    tech: {
      frontend: ["uni-app"],
      backend: ["Node.js", "Python", "Flask"],
      hardware: ["ESP32", "C++"],
      data: ["MySQL", "WebSocket", "ECharts"],
    },
    accent: "from-cyan-400 to-blue-500",
    border: "border-cyan-500/20",
    glow: "rgba(6,182,212,0.1)",
  },
  {
    title: "shareKexin",
    icon: "🏢",
    tagline: "科兴科技企业门户网站",
    description:
      "基于 Django 4.2 的全栈 Web 应用，包含企业招聘、新闻中心、资料下载等核心模块，采用 Bootstrap 响应式布局，SQLite 数据库。",
    tech: {
      frontend: ["Bootstrap", "CSS", "HTML"],
      backend: ["Django", "Python"],
      data: ["SQLite"],
    },
    accent: "from-indigo-400 to-purple-500",
    border: "border-purple-500/20",
    glow: "rgba(139,92,246,0.1)",
  },
  {
    title: "order-system",
    icon: "🍜",
    tagline: "美食智能点餐微信小程序",
    description:
      "基于 uni-app Vue 3 的微信小程序，Node.js/Express 后端提供 RESTful API，MySQL 管理菜单与订单数据，实现完整的点餐流程。",
    tech: {
      frontend: ["Vue", "uni-app"],
      backend: ["Node.js", "Express"],
      data: ["MySQL"],
    },
    accent: "from-orange-400 to-red-500",
    border: "border-orange-500/20",
    glow: "rgba(249,115,22,0.1)",
  },
];

const categoryColors: Record<string, string> = {
  frontend: "bg-blue-900/30 text-blue-300",
  backend: "bg-emerald-900/30 text-emerald-300",
  hardware: "bg-amber-900/30 text-amber-300",
  data: "bg-purple-900/30 text-purple-300",
};

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = sectionRef.current!.querySelectorAll<HTMLElement>("[data-anim]");
      gsap.fromTo(
        els,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-5xl"
    >
      <ParticleGrid className="opacity-30" />

      <div className="relative">
        <h1 data-anim className="text-3xl sm:text-4xl font-bold tracking-tight">
          项目
        </h1>
        <p data-anim className="mt-3 text-muted">
          从 0 到 1，把想法变成产品。
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} data-anim>
              <SpotlightCard
                glowColor={p.glow}
                className={`rounded-2xl border bg-card overflow-hidden ${p.border}`}
              >
                <div className={`h-1.5 bg-gradient-to-r ${p.accent}`} />

                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{p.icon}</span>
                    <div>
                      <h2 className="text-lg font-semibold text-foreground">
                        {p.title}
                      </h2>
                      <p className="text-xs text-accent">{p.tagline}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {p.description}
                  </p>

                  <div className="mt-4 space-y-2">
                    {Object.entries(p.tech).map(([cat, tags]) => (
                      <div key={cat} className="flex items-start gap-2">
                        <span className="text-xs text-muted w-14 shrink-0 pt-0.5">
                          {cat === "frontend" && "前端"}
                          {cat === "backend" && "后端"}
                          {cat === "hardware" && "硬件"}
                          {cat === "data" && "数据"}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {tags.map((t) => (
                            <span
                              key={t}
                              className={`px-1.5 py-0.5 rounded text-xs font-medium ${categoryColors[cat]}`}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
