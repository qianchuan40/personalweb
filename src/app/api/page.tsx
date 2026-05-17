"use client";

import { motion } from "framer-motion";
import SpotlightCard from "@/components/SpotlightCard";
import { fadeUp, stagger } from "@/lib/animations";

const formats = [
  { name: "DOCX", desc: "Microsoft Word 文档格式", color: "text-blue-400" },
  { name: "PDF", desc: "便携式文档格式", color: "text-red-400" },
  { name: "JPG", desc: "图片格式导出", color: "text-emerald-400" },
];

export default function ApiPage() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger()}
      className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-3xl"
    >
      <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl font-bold tracking-tight">
        API
      </motion.h1>
      <motion.p variants={fadeUp} className="mt-3 text-muted">
        文章导出 API，支持 Word / PDF / JPG 格式。
      </motion.p>

      <motion.section variants={fadeUp} className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">接口说明</h2>
        {/* Terminal-style code block */}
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
        <p className="mt-4 text-sm text-muted">
          功能开发中，敬请期待。
        </p>
      </motion.section>

      <motion.section variants={fadeUp} className="mt-12">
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
      </motion.section>
    </motion.div>
  );
}
