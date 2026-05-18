"use client";

import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import Typewriter from "@/components/Typewriter";
import GlowText from "@/components/GlowText";
import SpotlightCard from "@/components/SpotlightCard";
import PhotoCarousel from "@/components/PhotoCarousel";
import CircularGallery from "@/components/CircularGallery";
import TodoFAB from "@/components/TodoFAB";
import BlurText from "@/components/BlurText";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const projects = [
  {
    title: "meteo",
    desc: "校园气象物联网监测系统 — ESP32 硬件 + WebSocket 实时数据",
    href: "/projects",
    icon: "🌤️",
    glow: "rgba(6,182,212,0.12)",
  },
  {
    title: "shareKexin",
    desc: "科兴科技企业门户网站 — Django 全栈 + Bootstrap 响应式",
    href: "/projects",
    icon: "🏢",
    glow: "rgba(139,92,246,0.12)",
  },
  {
    title: "order-system",
    desc: "美食智能点餐小程序 — uni-app Vue 3 + Express 后端",
    href: "/projects",
    icon: "🍜",
    glow: "rgba(249,115,22,0.12)",
  },
];

export default function Home() {
  const [showIntro, setShowIntro] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const blogRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const sideLeftRef = useRef<HTMLDivElement>(null);
  const sideRightRef = useRef<HTMLDivElement>(null);

  // Fetch photos for carousel and gallery
  useEffect(() => {
    fetch("/api/upload")
      .then((r) => r.json())
      .then((data: string[]) => setPhotos(data))
      .catch(() => {});
  }, []);

  // Delay hero text reveal (after Typewriter finishes)
  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(true), 3200);
    return () => clearTimeout(timer);
  }, []);

  // Hero text fade in
  useEffect(() => {
    if (!showIntro || !heroTextRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroTextRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      );
    }, heroTextRef);
    return () => ctx.revert();
  }, [showIntro]);

  // Side decorations fade in
  useEffect(() => {
    if (!showIntro) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [sideLeftRef.current, sideRightRef.current].filter(Boolean),
        { opacity: 0, x: 24 },
        { opacity: 1, x: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, [showIntro]);

  // Projects scroll animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = projectsRef.current?.querySelectorAll<HTMLElement>("[data-card]");
      if (!cards?.length) return;

      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out",
          scrollTrigger: {
            trigger: projectsRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, projectsRef);
    return () => ctx.revert();
  }, []);

  // Gallery section animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!galleryRef.current) return;
      gsap.fromTo(
        galleryRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, galleryRef);
    return () => ctx.revert();
  }, [photos.length]);

  // Blog + Contact scroll animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = blogRef.current?.querySelectorAll<HTMLElement>("[data-anim]");
      if (!els?.length) return;

      gsap.fromTo(
        els,
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out",
          scrollTrigger: {
            trigger: blogRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, blogRef);
    return () => ctx.revert();
  }, []);

  // Build gallery items from photos
  const galleryItems = photos.slice(0, 12).map((url, i) => ({
    image: url,
    text: `照片 ${i + 1}`,
  }));

  return (
    <>
      {/* Hero — wider layout with side decorations */}
      <section className="relative px-4 sm:px-8 pt-20 sm:pt-28 pb-12 sm:pb-16 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-8 items-center">
          {/* Left side — decorative element */}
          <div
            ref={sideLeftRef}
            className="hidden lg:flex flex-col items-start gap-6 opacity-0"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs tracking-[0.25em] text-muted/50 uppercase">
                Portfolio
              </span>
              <div className="w-8 h-px bg-gradient-to-r from-accent/50 to-transparent" />
            </div>
            <p className="text-xs text-muted/40 leading-relaxed max-w-[120px]"
              style={{ writingMode: "vertical-rl" }}>
              保持好奇，保持热爱
            </p>
            {/* Decorative dots */}
            <div className="flex flex-col gap-2 mt-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
              <span className="w-1.5 h-1.5 rounded-full bg-accent/20" />
              <span className="w-1.5 h-1.5 rounded-full bg-accent/10" />
            </div>
          </div>

          {/* Center — main content */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center lg:col-span-1">
            {/* Code panel */}
            <SpotlightCard className="w-full rounded-2xl border border-border/40 bg-card p-5 sm:p-6 overflow-x-auto">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <Typewriter />
            </SpotlightCard>

            {/* Text panel */}
            <div ref={heroTextRef} className="w-full" style={{ opacity: 0 }}>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                {showIntro && (
                  <BlurText
                    text="全栈开发者"
                    className="text-foreground"
                    delay={60}
                    animateBy="letters"
                    direction="top"
                  />
                )}
                <span className="block h-4 sm:h-6" />
                <GlowText as="span" className="text-accent" delay={0.5}>
                  从硬件到云端
                </GlowText>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed max-w-md">
                计算机专业在读，热衷物联网与 Web 的交叉地带。
                喜欢把想法变成能跑的产品，享受从焊板子到写接口的完整链路。
              </p>
              <div className="mt-6 flex gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center px-5 py-2.5 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
                  style={{ boxShadow: "0 0 16px rgba(139,92,246,0.35)" }}
                >
                  查看项目
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center px-5 py-2.5 rounded-full border border-border text-muted text-sm font-medium hover:text-foreground hover:border-accent/40 transition-colors"
                >
                  了解更多
                </Link>
              </div>
            </div>
          </div>

          {/* Right side — social & decorative */}
          <div
            ref={sideRightRef}
            className="hidden lg:flex flex-col items-end gap-5 opacity-0"
          >
            <div className="flex flex-col gap-3">
              <a
                href="https://github.com/qianchuan40"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-xs text-muted/50 hover:text-accent transition-colors"
              >
                <span>GitHub</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
              </a>
              <a
                href="mailto:qianchuan40@github"
                className="group flex items-center gap-2 text-xs text-muted/50 hover:text-accent transition-colors"
              >
                <span>Email</span>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M2 3l6 5 6-5M3 3h10a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1z" />
                </svg>
              </a>
            </div>
            {/* Decorative line */}
            <div className="w-px h-12 bg-gradient-to-b from-accent/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* CircularGallery — full-width 3D scrolling gallery */}
      {galleryItems.length > 0 && (
        <section ref={galleryRef} className="py-14 sm:py-20" style={{ opacity: 0 }}>
          <div className="px-4 sm:px-6 mx-auto max-w-5xl mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              <GlowText as="span" delay={0} glow={false}>
                光影长廊
              </GlowText>
            </h2>
          </div>
          <div className="w-full" style={{ height: '480px', position: 'relative' }}>
            <CircularGallery
              items={galleryItems}
              bend={3}
              textColor="#e2e8f0"
              borderRadius={0.08}
              scrollSpeed={2}
              scrollEase={0.05}
            />
          </div>
        </section>
      )}

      {/* Projects */}
      <section ref={projectsRef} className="relative px-4 sm:px-6 py-14 sm:py-20">
        <div className="relative mx-auto max-w-5xl">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
            <GlowText as="span" delay={0} glow={false}>
              精选项目
            </GlowText>
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <div key={p.title} data-card>
                <Link href={p.href} className="block">
                  <SpotlightCard
                    glowColor={p.glow}
                    className="rounded-2xl border border-border/30 bg-card p-6"
                  >
                    <span className="text-2xl">{p.icon}</span>
                    <h3 className="mt-3 font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {p.desc}
                    </p>
                  </SpotlightCard>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog + Contact */}
      <section ref={blogRef} className="px-4 sm:px-6 py-14 sm:py-20 mx-auto max-w-5xl">
        <div className="grid sm:grid-cols-2 gap-10">
          <div data-anim>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              最近文章
            </h2>
            <p className="mt-3 text-muted">
              技术笔记和项目复盘即将上线。
            </p>
          </div>

          <div data-anim>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              来聊聊
            </h2>
            <p className="mt-3 text-muted">
              对物联网、Web 开发感兴趣？欢迎交流。
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href="mailto:qianchuan40@github"
                className="text-sm text-accent hover:text-accent-hover transition-colors"
              >
                qianchuan40@github →
              </a>
              <a
                href="https://github.com/qianchuan40"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <TodoFAB />
    </>
  );
}
