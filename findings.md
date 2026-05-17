# 研究发现

## 2026-05-16 — 项目启动

### 需求确认

- 展示作品集 + 个人简介 + PDF 图书资料库 + API 导出
- Apple 官网极简风格，强调色参考 Apple 产品页蓝色系
- 目标：做一个真正能用的、拿得出手的个人网站

### 技术栈

- **框架**：Next.js (App Router)
- **样式**：Tailwind CSS
- **动画**：Framer Motion
- **内容**：MDX（博客）+ 本地文件（PDF 图书库）
- **设计参考**：Apple 官网 — 极简、大留白、大字号、丝滑滚动动画

### 项目信息（作品集）

| 项目 | 描述 | 技术栈 |
|------|------|--------|
| **meteo** | 校园气象物联网监测系统 — uni-app 前端 + ESP32 硬件固件 + Node.js/WebSocket/MySQL 服务端 + Python Flask 查询 API | uni-app, JS, Python, C++ |
| **shareKexin** | 科兴科技企业门户网站 — Django 4.2 + SQLite + Bootstrap 全栈 Web 应用，企业招聘/新闻中心/资料下载 | Django, Python, CSS, JS, HTML |
| **order-system** | 基于微信小程序的美食智能点餐系统 — uni-app Vue 3 + Node.js/Express + MySQL | Vue, uni-app, JS, Node.js |

### PDF 图书资料库

**新概念英语栏目**：
- 新概念英语(第一册) — 9.3MB PDF ✓
- 新概念英语(第二册) — 16.8MB PDF ✓（已修复：原文件名过长导致 Windows 元数据损坏，改名后恢复正常）
- 新概念英语(第三册) — 12.2MB PDF ✓
- 新概念英语(第四册) — 27.3MB PDF ✓（同上修复）

**经管**：
- 富爸爸穷爸爸 — 20.1MB PDF ✓

**文学**：
- 百年孤独 插图纪念版 — 31.9MB PDF ✓

### API 导出模块

- 开放 API 端点，将文章导出为 Word (DOCX)、PDF、JPG 等格式
- 技术方案待调研：前端生成 vs 服务端生成

### 待调研

- PDF/DOCX/JPG 导出的具体技术实现方案
- 图书资料库的 PDF 在线预览方案
- 第二册/第四册 PDF 文件修复方案

---

*持续更新中*
