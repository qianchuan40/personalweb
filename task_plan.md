# 任务规划 — 个人网站

## 项目概述

个人网站，包含：作品集展示、个人简介、PDF 图书资料库、博客、API 导出。

## 阶段规划

### 阶段 0：需求澄清与技术选型 ✅

- [x] 明确各模块的具体需求与内容
- [x] 技术栈：Next.js (App Router) + Tailwind CSS + Framer Motion + MDX
- [x] 设计方向：Apple 官网极简风，强调色参考 Apple 产品页蓝色系
- [x] 页面结构与路由设计：
  - `/` — 首页（简历式自我介绍 Hero）
  - `/about` — 个人简介
  - `/projects` — 作品集
  - `/library` — PDF 图书资料库（按分类栏目展示）
  - `/library/[category]` — 分类详情页
  - `/api` — 文章导出 API（Word/PDF/JPG）+ 使用文档
- [x] 项目内容确认：
  - **meteo** — 校园气象物联网监测系统（uni-app + ESP32 + Node.js/WebSocket + MySQL + Python Flask + ECharts）
  - **shareKexin** — 科兴科技企业门户网站（Django 4.2 + SQLite + Bootstrap）
  - **order-system** — 美食智能点餐微信小程序（uni-app Vue 3 + Node.js/Express + MySQL）
- [x] PDF 图书资料库（按类别分栏目，仅 PDF）：
  - **英语学习** — 新概念英语 第一册、第三册（二/四册待修复）
  - **经管** — 富爸爸穷爸爸
  - **文学** — 百年孤独
  - 路由：`/library` → `/library/english`、`/library/business`、`/library/literature`
- [x] 部署方案：本机开发 → 未来购买服务器 + 域名

### 阶段 1：项目搭建 ✅

- [x] 初始化 Next.js 项目脚手架
- [x] 安装依赖（tailwindcss, framer-motion, mdx 相关等）
- [x] 配置 Tailwind + 全局设计 Token（颜色/字体/间距）
- [x] 搭建 Layout + Header + Footer 基础框架
- [x] 搭建路由骨架

### 阶段 2：核心页面开发 ✅

- [x] 首页 — Hero 自我介绍 + 精选项目 + 最新文章（Framer Motion 入场动画）
- [x] 个人简介页 — 文字介绍 + 技能标签动效 + 经历时间线
- [x] 作品集页 — 项目卡片网格 + hover 动效 + 技术标签交互动画
- [x] 图书资料库 — 分类栏目（图标 + 动效）+ 图书列表过渡动画
- [x] API 页 — 文档 + 格式卡片 + 视觉升级

### 阶段 3：打磨与部署

- [x] 响应式适配（Header 移动端汉堡菜单、全局断点调整 px-4/sm:px-6、字号响应式）
- [x] Framer Motion 动画打磨（共享动画配置、prefers-reduced-motion 支持、Apple 缓动曲线）
- [x] 性能优化（字体 display:swap、loading.tsx 骨架屏、自定义 404 页面）
- [ ] 部署上线（待购买服务器/域名）

### 阶段 4：科技风视觉重构 ✅

- [x] 全局色彩系统重构（深空黑 #050510 + 电光紫 #8b5cf6）
- [x] AuroraBackground — CSS 光斑漂移动画全局背景
- [x] SpotlightCard — 鼠标追踪 radial-gradient 光晕
- [x] GlowText — 逐字 blur→clear 入场 + text-shadow 紫光
- [x] ParticleGrid — CSS 点阵网格背景
- [x] 首页重构 — Aurora + GlowText Hero + SpotlightCard 项目
- [x] 项目页 — SpotlightCard + 三色独立 + ParticleGrid
- [x] 关于页 — SpotlightCard 工具区 + 技能 hover 紫光 + 时间线脉冲
- [x] 资料库/API 适配
- [ ] anime.js 时间线动画（待 `npm install animejs`）

---

*状态：科技风重构完成，仅剩部署上线 | 最后更新：2026-05-17*
