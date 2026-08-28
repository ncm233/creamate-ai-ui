# 🎨 CreaMate.ai — 4 Unique UI Frontend Design Directions

> **CreaMate.ai** 创作者全流程 AI 工作台 · 4 套差异化高阶前端视觉系统探索与交互原型展示。

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Online%20Showcase-6366f1?style=for-the-badge&logo=vercel)](https://creamate-ui-showcase.netlify.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/ncm233/creamate-ai-ui)

---

## 🌟 在线演示页面 (Live Demos)

| 页面 / 方案 | 在线直达链接 | 核心设计风格与调性 |
| :--- | :--- | :--- |
| **🏛️ 4合1 交互式门户 (Hub)** | [👉 打开主站演示](https://creamate-ui-showcase.netlify.app/index.html) | 集成实时自适应视口切换、横向对比大图看板与方案拆解 |
| **01. The Private Edit** | [👉 打开独立演示](https://creamate-ui-showcase.netlify.app/private-edit-v2.html) | 奢华高定杂志风 · 浓缩咖啡黑 / 古董黄铜金 / 优雅衬线 |
| **02. KOL Cinema** | [👉 打开独立演示](https://creamate-ui-showcase.netlify.app/film-agency.html) | 电影质感经纪台 · 极黑底色 / 暗房绯红 / 全幅循环视频 HUD |
| **03. Creator Pop** | [👉 打开独立演示](https://creamate-ui-showcase.netlify.app/paper-pop.html) | 多巴胺波普新粗野 · 柠檬酸黄 / 电光粉 / 视差悬浮徽章 |
| **04. Living Archive** | [👉 打开独立演示](https://creamate-ui-showcase.netlify.app/living-archive.html) | 人文长青档案室 · 深松绿 / 陶土铁锈红 / 拱形艺术画框 |

*(备用 GitHub Pages 地址: `https://ncm233.github.io/creamate-ai-ui/`)*

---

## 🖼️ 4 套方案横向全景看板 (Master Showcase)

![CreaMate.ai 4 UI Directions Showcase](previews/ui-comparison-showcase.png)

---

## 📐 4 套设计语言深度对比

### 1. ☕ The Private Edit (高定杂志奢华风)
* **入口文件**：`private-edit-v2.html`
* **目标受众**：追求品牌质感与高客单价商单合作的头部/中头部博主（Beauty, Fashion, Luxury）。
* **调色盘**：浓缩咖啡黑 (`#15120f`)、古董黄铜金 (`#b99568`)、骨色象牙白 (`#eee7dc`)。
* **排版**：高对比度古典衬线 `Cormorant Garamond` + 紧凑等宽数字 `Space Mono`。
* **动效特征**：开场 1.55s 杂志对页展开、工作台静物微光流转、精致数据指标悬浮卡。

---

### 2. 🎬 KOL Cinema / Film Agency (电影质感经纪台)
* **入口文件**：`film-agency.html`
* **目标受众**：将自身包装为时尚面孔与商业代言人的签约 KOL 与模特。
* **调色盘**：极夜黑 (`#07090c`)、金属银白 (`#f1f2f2`)、胶片暗房绯红 (`#b93832`)。
* **排版**：超高浓缩现代大字 `Bebas Neue` + 斜体衬线混合排版 + HUD 取景框。
* **动效特征**：全屏自适应循环背景视频、镜头视差跟随、时间码动态帧计数器、底部电影字幕轮播。

---

### 3. ⚡ Creator Pop (多巴胺新粗野波普)
* **入口文件**：`paper-pop.html`
* **目标受众**：TikTok、Shorts、Reels 等高频更新、追求爆款与快速转化的年轻创作群体。
* **调色盘**：柠檬酸黄 (`#eaff4d`)、电光荧光粉 (`#ff3dad`)、深洋紫 (`#603cff`)、硬核墨黑 (`#17131c`)。
* **排版**：粗壮现代黑体 `Bricolage Grotesque` + 超黑大标题 `Archivo Black`。
* **动效特征**：新粗野主义硬边阴影（`box-shadow: 7px 7px 0 #ff3dad`）、鼠标视差 3D 浮动卡片、动态跑马灯贴纸。

---

### 4. 📜 Living Archive (人文长青档案室)
* **入口文件**：`living-archive.html`
* **目标受众**：深度内容创作者、播客主、纪录片导演与知识型博主。
* **调色盘**：复古深松针绿 (`#20332a`)、陶土铁锈红 (`#a65537`)、温润羊皮纸原色 (`#e9e5da`)。
* **排版**：经典学术衬线 `Cormorant Garamond` + 档案印章编码 `Space Mono`。
* **动效特征**：开场上下双向对开档案帘幕（1.9s）、拱形几何画框、模拟纸张纤维噪点肌理。

---

## 🛠️ 技术架构与工程实现

本项目采用 **单套核心驱动 + 4 套独立视觉皮肤 (Unified Multi-Theme Architecture)** 模式：

```
creamate-ai-ui/
├── index.html                  # 交互式门户主页（自适应视口预览器 + 全景看板）
├── private-edit-v2.html        # 方案 1 入口：The Private Edit
├── film-agency.html            # 方案 2 入口：KOL Cinema
├── paper-pop.html              # 方案 3 入口：Creator Pop
├── living-archive.html         # 方案 4 入口：Living Archive
├── site.js                     # 引导加载器（防白屏闪烁与动态样式挂载）
├── site.css                    # 基础样式重置
├── unified-v2.js               # 主控脚本（SEO Schema、Tab工作台、表单即时校验、浮动导航）
├── unified-v2.css              # 通用骨架网格与响应式布局
├── concept-distinction.css     # 4 套方案专属调色盘、字体与组件样式
├── art-direction-v6.css        # 高阶艺术动效（流光、镜头移动、视差物理）
├── assets/                     # 摄影大片、创作者头像与视觉资产
└── previews/                   # 渲染高清截图与 2x 视网膜对比总览图
```

---

## 💻 本地运行指南

无需安装任何繁重的打包工具，直接使用任意静态服务器即可运行：

```bash
# 使用 Python 启动本地服务器
python -m http.server 8000

# 或使用 Node.js npx serve
npx serve .
```

在浏览器中打开 `http://localhost:8000` 即可浏览全部 4 套方案与交互式切换看板。

---

## 📄 开源许可

本项目遵循 MIT 协议。
