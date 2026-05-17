"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SpotlightCard from "@/components/SpotlightCard";
import { fadeUp, stagger } from "@/lib/animations";

const categories = [
  { slug: "english", title: "英语学习", description: "新概念英语系列", count: 4, icon: "📖" },
  { slug: "business", title: "经管", description: "财商与商业思维", count: 3, icon: "💼" },
  { slug: "literature", title: "文学", description: "经典文学作品", count: 2, icon: "📚" },
];

export default function Library() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger()}
      className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-5xl"
    >
      <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl font-bold tracking-tight">
        资料库
      </motion.h1>
      <motion.p variants={fadeUp} className="mt-3 text-muted">
        PDF 图书资料，按分类整理。
      </motion.p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <motion.div key={c.slug} variants={fadeUp}>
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
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
