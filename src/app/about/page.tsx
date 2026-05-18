"use client";

import { useRef, useEffect } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import { gsap } from "@/lib/gsap";

const skillGroups = [
  {
    label: "前端",
    color: "bg-blue-900/30 text-blue-300",
    items: ["TypeScript", "React", "Next.js", "Vue", "uni-app", "Tailwind CSS"],
  },
  {
    label: "后端",
    color: "bg-emerald-900/30 text-emerald-300",
    items: ["Node.js", "Express", "Python", "Django", "Flask"],
  },
  {
    label: "硬件 & 数据",
    color: "bg-amber-900/30 text-amber-300",
    items: ["ESP32", "MySQL", "WebSocket", "Git"],
  },
];

const tools = ["VS Code", "Postman", "Figma", "Arduino IDE", "Docker", "GitHub"];

const timeline = [
  { year: "至今", title: "全栈方向积累", desc: "React / Next.js / Node.js / Python 多线并进，每周投入 40h+" },
  { year: "2024", title: "order-system", desc: "首个完整小程序项目 — uni-app Vue 3 + Express + MySQL" },
  { year: "2024", title: "shareKexin", desc: "企业门户网站 — Django 全栈 + Bootstrap 响应式" },
  { year: "2023", title: "meteo", desc: "物联网入门 — ESP32 硬件 + WebSocket + ECharts 可视化" },
  { year: "2023", title: "大学入学", desc: "计算机科学与技术专业" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const skillTagsRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = sectionRef.current!.children;
      gsap.fromTo(
        els,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" }
      );
    }, sectionRef);

    // Hover effect for skill tags
    skillTagsRef.current.forEach((el) => {
      if (!el) return;
      el.addEventListener("mouseenter", () => {
        gsap.to(el, { scale: 1.05, y: -1, boxShadow: "0 0 12px rgba(139,92,246,0.3)", duration: 0.2 });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(el, { scale: 1, y: 0, boxShadow: "0 0 0px rgba(139,92,246,0)", duration: 0.2 });
      });
    });

    return () => ctx.revert();
  }, []);

  const setSkillRef = (el: HTMLSpanElement | null, i: number) => {
    skillTagsRef.current[i] = el!;
  };

  let skillIdx = 0;

  return (
    <div
      ref={sectionRef}
      className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-3xl"
    >
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">关于我</h1>

      <section className="mt-8 space-y-4 text-muted leading-relaxed">
        <p>
          计算机专业在读，全栈方向。当前阶段的核心任务只有一个：
          <span className="text-foreground font-medium">打好基础，做出产品。</span>
        </p>
        <p>
          技术覆盖前端、后端和硬件三层。擅长 React/Vue 生态和 Node.js/Python 后端，
          也折腾过 ESP32 单片机和 WebSocket 实时通信。对物联网 × Web 的交叉地带特别着迷。
        </p>
        <p>
          相信"做出来"比"想清楚"更重要。每周 40 小时以上的投入，正在积累第一批拿得出手的作品。
        </p>
      </section>

      {/* Skills */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">技能</h2>
        <div className="mt-4 space-y-3">
          {skillGroups.map((group) => (
            <div key={group.label} className="flex items-start gap-3">
              <span className="text-xs text-muted w-20 shrink-0 pt-1">{group.label}</span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => {
                  const idx = skillIdx++;
                  return (
                    <span
                      key={skill}
                      ref={(el) => setSkillRef(el, idx)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-default ${group.color}`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">常用工具</h2>
        <SpotlightCard className="mt-3 rounded-2xl border border-border/40 bg-card p-5">
          <div className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-full bg-muted-light text-sm text-foreground/70 border border-border/30"
              >
                {t}
              </span>
            ))}
          </div>
        </SpotlightCard>
      </section>

      {/* Timeline */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">经历</h2>
        <div className="mt-5 relative">
          <div className="absolute left-2.5 top-0 bottom-0 w-px bg-border/60" />

          <ul className="space-y-5">
            {timeline.map((item, i) => (
              <li key={i} className="relative pl-8">
                <span
                  className={`absolute left-1.5 top-1.5 w-2.5 h-2.5 rounded-full border-2 ${
                    i === 0
                      ? "bg-accent border-accent"
                      : "bg-background border-border"
                  }`}
                  style={
                    i === 0
                      ? { boxShadow: "0 0 8px rgba(139,92,246,0.5)" }
                      : undefined
                  }
                />
                <span className="text-xs font-semibold text-accent">{item.year}</span>
                <h3 className="text-sm font-medium text-foreground mt-0.5">{item.title}</h3>
                <p className="text-sm text-muted mt-0.5">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interests */}
      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">兴趣</h2>
        <p className="mt-3 text-muted leading-relaxed">
          IoT 智能硬件 · Web 全栈开发 · 开源贡献 · 用技术解决身边真实问题。
          相信每个开发者都应该有自己的"车库项目"。
        </p>
      </section>
    </div>
  );
}
