# 进度日志

## 2026-05-16

### 会话 #1 — 项目启动 / 需求澄清

- 用户提出要做个人网站
- 明确了四个核心模块：作品集、个人简介、API接入导出、博客
- 进入需求澄清阶段

### 会话 #2 — 阶段 1 完成 / 项目搭建

- 初始化 Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- 安装 framer-motion、@next/mdx、@mdx-js/mdx、@mdx-js/react
- 配置 Apple 风格设计 Token（色彩系统：accent #0071e3）
- 搭建全局 Layout（Header 导航栏 + Footer）
- 搭建全部路由骨架：/ /about /projects /library /library/[category] /api
- 项目编译通过，所有页面静态生成

### 会话 #3 — 阶段 2 完成 / 核心页面动效打磨

- 首页：Hero 文字渐入动画（staggerChildren）、项目卡片 hover 动效、滚动触发
- 关于页：stagger 入场、技能标签依次弹出 + hover 微动效
- 项目页：卡片 hover 上浮 + 阴影、技术标签 hover 变色
- 资料库：分类图标 + 卡片 hover 动效、图书列表入场过渡
- API 页：格式卡片 hover 动效、代码块配色（GET 高亮）
- 所有动效用 Framer Motion，编译通过

### 会话 #4 — 阶段 3 / 响应式 + 动画打磨 + 性能

- Header 移动端汉堡菜单（AnimatePresence 过渡动画）
- 全部页面响应式断点调整（px-4/sm:px-6、字号从 3xl→5xl 按屏幕缩放）
- 创建共享动画配置 `src/lib/animations.ts`（fadeUp/fadeIn/scaleIn/stagger）
- 全局 `prefers-reduced-motion: reduce` 支持
- Apple 风格缓动曲线（cubic-bezier）
- 字体 display:swap 避免 FOIT
- 资料库详情页 loading.tsx 骨架屏
- 自定义 404 页面（Apple 风格）
- 安装 RTK (Rust Token Killer) v0.40.0 — 全局 Token 优化代理
- 服务器端仍运行、全部路由 200

### 会话 #5 — UI 全面升级 / 暗色模式 + 页面重设计

- **暗色模式**：Apple 黑色主题，全局语义色 Token 自动切换（@media prefers-color-scheme）
- **首页重构**：双栏 Hero 布局，代码打字机动画组件，项目卡片加图标，底部联系方式 CTA
- **项目页**：三张卡片独立配色体系（青/靛/橙），技术栈按领域分组着色（前端/后端/硬件/数据），顶部渐变条
- **关于页**：技能按领域分组（蓝/绿/琥珀色系），常用工具展示，经历时间线重设计（年份+圆点+详情）
- **SEO**：每个路由独立的 layout.tsx + metadata，Google 可搜索
- 9 本 PDF 全部接入资料库，支持在线阅读 + 下载

### 会话 #6 — 科技风/未来风 视觉重构

- **参考源**：ReactBits.dev（Aurora/SpotlightCard/PixelCard）+ anime.js（时间线动画/SVG变形）
- **色系重构**：深空黑 `#050510` + 电光紫 `#8b5cf6` + 青色点缀 `#06b6d4`，强制暗色
- **AuroraBackground**：3 个紫色光斑 CSS 漂移动画 + 噪点纹理，全局背景
- **SpotlightCard**：鼠标追踪 radial-gradient 光晕，hover 时边框发光
- **GlowText**：逐字 blur→clear 入场 + 紫色 text-shadow
- **ParticleGrid**：CSS 点阵网格背景，双密度层
- **首页**：Aurora 背景 + SpotlightCard 代码面板 + GlowText Hero + 项目 SpotlightCard
- **项目页**：SpotlightCard 包裹每张卡片 + 三色独立（青/紫/橙）+ ParticleGrid
- **关于页**：SpotlightCard 包裹工具区 + 技能标签 hover 紫光 + 时间线节点脉冲
- **资料库/API**：SpotlightCard 分类卡片 + 终端风格代码块
- **阅读器**：自动适配暗色
- 移除全部浅色模式，所有页面统一黑紫主题

---

### 待完成

- `npm install animejs` + 首页 anime.js 编排时间线动画
- 部署上线（需先购买域名 + 服务器/Vercel）

---

*持续更新中*
