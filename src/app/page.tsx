"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Typewriter from "@/components/Typewriter";
import GlowText from "@/components/GlowText";
import SpotlightCard from "@/components/SpotlightCard";
import ParticleGrid from "@/components/ParticleGrid";
import { fadeUp, stagger } from "@/lib/animations";
import { useEffect, useState } from "react";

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

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(true), 3200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative px-4 sm:px-6 pt-16 sm:pt-24 pb-12 sm:pb-16 mx-auto max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Code panel */}
          <SpotlightCard className="rounded-2xl border border-border/40 bg-card p-5 sm:p-6 overflow-x-auto">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <Typewriter />
          </SpotlightCard>

          {/* Text panel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showIntro ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              <GlowText as="span" className="text-foreground">
                全栈开发者
              </GlowText>
              <br />
              <GlowText
                as="span"
                className="text-accent"
                delay={0.5}
              >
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
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="relative px-4 sm:px-6 py-14 sm:py-20">
        <ParticleGrid />
        <div className="relative mx-auto max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="text-xl sm:text-2xl font-semibold tracking-tight"
          >
            <GlowText as="span" delay={0} glow={false}>
              精选项目
            </GlowText>
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger(0.08)}
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((p) => (
              <motion.div key={p.title} variants={fadeUp}>
                <Link href={p.href} className="block">
                  <SpotlightCard
                    glowColor={p.glow}
                    className="rounded-2xl border border-border/30 bg-card p-6"
                  >
                    <span className="text-2xl">{p.icon}</span>
                    <h3 className="mt-3 font-semibold text-foreground group-hover:text-accent transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {p.desc}
                    </p>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog + Contact */}
      <section className="px-4 sm:px-6 py-14 sm:py-20 mx-auto max-w-5xl">
        <div className="grid sm:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              最近文章
            </h2>
            <p className="mt-3 text-muted">
              技术笔记和项目复盘即将上线。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              来聊聊
            </h2>
            <p className="mt-3 text-muted">
              对物联网、Web 开发感兴趣？欢迎交流。
            </p>
            <a
              href="mailto:qianchuan40@github"
              className="inline-flex items-center mt-3 text-sm text-accent hover:text-accent-hover transition-colors"
            >
              qianchuan40@github →
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
