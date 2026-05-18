# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

个人网站 — 深色科技风（黑+紫），Next.js 16 App Router，GSAP 动画，Tailwind CSS v4。

## 常用命令

```bash
npm run dev        # 开发服务器
npm run build      # 生产构建
npm run lint       # ESLint
```

## 关键架构

### Next.js 16 注意

这是 Next.js 16，有破坏性变更。写代码前先读 `node_modules/next/dist/docs/` 中相关文档。AGENTS.md 有更详细说明。

### 动画引擎：GSAP + ScrollTrigger

已从 Framer Motion 完全迁移到 GSAP。核心模块：

- `src/lib/gsap.ts` — 注册 ScrollTrigger，导出共享工具函数（`fadeUpScroll`、`staggerFadeIn`）、缓动常量（`ease`）、`reducedDuration`（prefers-reduced-motion 兼容）
- `src/lib/animations.ts` — 从 gsap.ts 重导出，加 `DURATION` / `EASE` 常量

**React 中使用 GSAP 的唯一模式：**

```tsx
const ref = useRef<HTMLDivElement>(null);
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.fromTo(ref.current, { y: 24, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.6, ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none none" },
    });
  }, ref);
  return () => ctx.revert(); // 清理所有动画
}, []);
```

**保留的纯 CSS/React 组件（不需要 GSAP 迁移）：**
- `AuroraBackground.tsx` — CSS `@keyframes` 漂移光斑
- `ParticleGrid.tsx` — CSS `@keyframes` 点阵网格
- `SpotlightCard.tsx` — React state 鼠标追踪光晕
- `Typewriter.tsx` — React state 逐字打字
- `ParticleCanvas.tsx` — Canvas + requestAnimationFrame 粒子系统

### Tailwind v4 主题

`globals.css` 中用 `@theme inline` 定义设计令牌：

| Token | 值 | 用途 |
|-------|-----|------|
| `--color-background` | `#050510` | 极深黑底 |
| `--color-foreground` | `#e2e8f0` | 主文字 |
| `--color-accent` | `#8b5cf6` | 紫色强调 |
| `--color-muted` | `#94a3b8` | 次要文字 |
| `--color-border` | `#1e1e3a` | 边框 |
| `--color-card` | `#0d0d24` | 卡片背景 |

通过 SettingsContext 可动态覆盖 `--color-accent`。

### 组件树 & 数据流

```
layout.tsx (body pb-16 为播放器留空)
└── Providers.tsx
    ├── SettingsProvider (localStorage 持久化设置，CSS 变量注入)
    ├── ParticleCanvas (canvas 粒子背景)
    ├── {children} (页面内容)
    └── MusicPlayer (fixed bottom-0 z-[60], 始终渲染)
```

### 设置系统

`src/lib/settings-context.tsx` — SettingsContext + SettingsProvider：
- `backgroundImage` / `backgroundBlur` — AuroraBackground 读取
- `accentColor` — 注入 `--color-accent` CSS 变量，4 个预设色（紫/青/蓝/绿）
- 通过 `useSettings()` hook 消费
- localStorage key: `site-settings`

### 音乐播放器

`src/components/MusicPlayer.tsx` — 底部固定播放栏 + 全屏模式：

- 歌曲数据：`src/lib/music-data.ts`（`playlist` 数组，LRC 歌词解析）
- 音频文件：`public/audio/`
- 歌词持久化：localStorage key `lyrics:<文件路径>`，手动打轴工具 `LyricsTimer.tsx` / `LyricsAutoTimer.tsx`
- 全屏和普通模式状态完全隔离（`showList`/`showMode` vs `fsShowList`/`fsShowMode`）
- 5 种播放模式：顺序/列表循环/随机/单曲循环/单曲播放
- `overflow-hidden` 在 `panelRef` 上，播放列表抽屉必须在 `panelRef` 外部以免被裁剪

### 照片墙 & 上传

- 页面：`src/app/gallery/page.tsx`
- Lightbox：`PhotoLightbox.tsx`（GSAP 过渡，键盘/手势导航，Portal）
- 上传 API：`src/app/api/upload/route.ts`（POST multipart → `public/uploads/photos/`，manifest.json 索引）
- 照片目录：`public/uploads/photos/`

### 路由结构

| 路由 | 页面 | 关键组件 |
|------|------|----------|
| `/` | 首页 | Typewriter, PhotoCarousel, SpotlightCard, TodoFAB |
| `/about` | 个人简介 | BackButton |
| `/projects` | 作品集 | BackButton |
| `/library` | 资料库首页 | SpotlightCard, BackButton |
| `/library/[category]` | 分类详情 | CategoryContent, BackButton |
| `/read/[...slug]` | PDF 阅读器 | iframe 嵌入 |
| `/gallery` | 照片墙 | PhotoLightbox, 上传 |
| `/settings` | 设置页 | SettingsForm |
| `/api` | API 文档 | BackButton |

### 关键约定

- 所有页面组件标记 `"use client"`（项目依赖 GSAP、localStorage 等浏览器 API）
- `params` 是 `Promise`，必须 `await`（Next.js 16 同步 params 已废弃）
- GSAP 动画在 `useEffect` 中设置，返回 `ctx.revert()` 清理
- z-index 层级：AuroraBackground `-z-10` → 页面内容 → Footer → MusicPlayer `z-[60]` → 全屏 `z-[100]`
- `body` 有 `pb-16`（64px）为底部播放栏留空
