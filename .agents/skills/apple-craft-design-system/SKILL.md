---
name: apple-craft-design-system
description: >-
  Enforce the Apple/Craft human-centric minimalist design system for web development.
  Use this skill whenever designing, building, or refactoring web pages, components,
  styling tokens, and UI elements to achieve an authentic, human-crafted, premium aesthetic
  (large continuous squircle radius, soft diffused shadows, Apple tech blue, no-AI-gimmick restraint).
---

# Apple / Craft 人文大圆角极简设计系统 (Apple & Craft Minimalist Design System)

本技能定义了一套基于 **Apple 官网 / Craft Docs** 哲学的人文极简设计语言。核心目标是**彻底去除“AI 生成感”**（去廉价流光、去霓虹渐变、去复杂粒子），追求极致的呼吸感、高级克制、连续平滑大曲率圆角与真实物理漫反射质感。

---

## 1. 核心设计令牌 (Design Tokens)

### 1.1 色彩系统 (Color Palette)

- **浅色模式 (Light)**:
  - 页面主画布底色: `#f5f5f7` (Apple Signature Off-white Canvas)
  - 容器/卡片表面: `#ffffff` (Pure White Surface)
  - 标题与强调文字: `#1d1d1f` (炭黑，避免刺眼的粗暴纯黑)
  - 正文次级文本: `#515154`
  - 辅助/微弱文本: `#86868b`
  - 品牌科技蓝 (Primary): `#0071e3` (Apple Official Pure Tech Blue)
  - 浅蓝容器/胶囊底: `#e8f2fc` / `rgba(0, 113, 227, 0.08)`
- **深色模式 (Dark)**:
  - 页面主画布底色: `#000000` (Pure Black Canvas)
  - 容器/卡片表面: `#161617` (Graphite Dark Surface)
  - 次级悬浮/底色: `#1d1d1f`
  - 标题与强调文字: `#f5f5f7`
  - 正文次级文本: `#a1a1a6`
  - 辅助/微弱文本: `#6e6e73`
  - 品牌科技蓝 (Primary): `#2997ff` (Apple Dark Mode Vivid Blue)

### 1.2 圆角体系 (Continuous Squircle Radius)

- **卡片与主容器**: `rounded-2xl` (16px) 或 `rounded-3xl` (24px)
- **交互按钮与 Pill 药丸**: `rounded-full` (9999px 平滑胶囊)
- **内部小徽章/小图标容器**: `rounded-xl` (12px) 或 `rounded-full`
- **禁止使用**: 锐利生硬的小方圆角 (4px) 或比例不协调的椭圆。

### 1.3 边框与阴影规范 (Border & Diffused Shadows)

- **无明显重边框**: 摒弃 `border-gray-400` 等明显灰线，仅使用极淡的 `rgba(0, 0, 0, 0.04)` 或暗色下 `rgba(255, 255, 255, 0.08)`。
- **漫反射软阴影 (Soft Diffused Shadow)**:
  - 默认状态: `0 4px 20px -2px rgba(0, 0, 0, 0.04), 0 2px 6px -1px rgba(0, 0, 0, 0.02)`
  - 悬停提升: `0 20px 40px -12px rgba(0, 0, 0, 0.08), 0 8px 16px -4px rgba(0, 0, 0, 0.03)`
  - 深色模式: `0 16px 36px -8px rgba(0, 0, 0, 0.6)`

---

## 2. 去 AI 化工程准则 (Anti-AI & Human-Crafted Checklist)

在编写任何页面与组件时，必须严格执行以下**反 AI 刻板印象检查清单**：

| ❌ 严禁使用的 AI 廉价特征 (AI Vibe)                         | ✅ 人文极简标准做法 (Human-Crafted)                                                           |
| :---------------------------------------------------------- | :-------------------------------------------------------------------------------------------- |
| **滥用彩虹/青紫渐变文字** (`linear-gradient(cyan, purple)`) | **纯净纯色标题**（浅色 `#1d1d1f`，深色 `#f5f5f7`），依靠字阶（48px/60px）与字重对比建立层级。 |
| **浮夸的霓虹外发光** (`box-shadow: 0 0 30px #3b82f6`)       | **细腻漫反射微投影** 或 **低透明度填充色块**。                                                |
| **背景多层旋转粒子、光斑 (Aurora blob/canvas)**             | **大面积纯净留白** + 极淡的自然冷灰渐变，让内容成为视觉绝对核心。                             |
| **按钮扫光、高频晃动动画** (`@keyframes shine/bounce`)      | **克制的 150ms 阻尼微缩放** (`hover:scale-[1.02] active:scale-[0.98] transition-all`)。       |
| **密密麻麻的装饰性 Emoji 与无意义描边**                     | **精简高质感的单色 Feather/Tabler 图标**，统一 20px~24px 尺寸。                               |
| **生硬直白的色块卡片堆砌**                                  | **自然大留白 (padding 2rem~3.5rem)**，卡片间距 `gap-6`~`gap-8`，呼吸感充足。                  |

---

## 3. 标准组件实现模式 (Component Templates)

### 3.1 人文药丸按钮 (Pill Button)

```html
<!-- Primary Button -->
<a
  href="/start"
  class="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-sm"
>
  立即体验
</a>

<!-- Secondary Button -->
<a
  href="/docs"
  class="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15 text-[#1d1d1f] dark:text-[#f5f5f7] font-medium text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
>
  了解详情
</a>
```

### 3.2 大曲率漫反射卡片 (Squircle Card)

```html
<div
  class="rounded-3xl bg-white dark:bg-[#161617] p-8 transition-all duration-300 hover:-translate-y-1 shadow-[0_4px_24px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] border border-black/[0.04] dark:border-white/[0.06]"
>
  <span
    class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#e8f2fc] text-[#0071e3] dark:bg-[#2997ff]/15 dark:text-[#2997ff]"
  >
    旗舰工具
  </span>
  <h3 class="mt-4 text-xl font-bold text-[#1d1d1f] dark:text-[#f5f5f7]">澎湃解锁工具箱</h3>
  <p class="mt-2 text-sm text-[#86868b] dark:text-[#a1a1a6] leading-relaxed">
    专为移动设备深度定制，一键解锁与系统管理，带来极致纯净体验。
  </p>
</div>
```

---

## 4. 实施流程 (Execution Protocol)

1. **统一 Design Tokens**: 首先在 CSS 根变量中定义 `--aw-font-sans`, `--aw-color-primary: #0071e3`, `--aw-color-bg-page: #f5f5f7`, `--aw-radius-card: 24px` 等。
2. **清理 AI 残留**: 全面检索并移除旧有 CSS 中的 `shine`, `btn-glow`, `aurora-bg`, `shadow-neon`, `gradient-text` 等发光渐变特效。
3. **重构基础容器**: 将全站 Cards, Hero, Navigation, Bento 重构为大曲率无边框/微边框漫反射形态。
4. **验证响应式与暗色**: 确保无论在移动端、大屏桌面，还是浅色/深色模式下，都保持清晰对比度与充沛留白。
