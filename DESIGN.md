# DESIGN.md — Portfolio

> 所有组件的单一设计真相来源。本文不描述"怎么做"，只定义"是什么"。
> 任何视觉决策都应能在本文中找到对应令牌。

---

## 1. 设计哲学

| 原则 | 说明 |
|------|------|
| **背景是主角** | 大面积深色留白承载视觉重量，UI 元素是客人——默认隐身，hover 才现身 |
| **单一强调色** | 全站只用一个强调色，靠明度层次而非色彩数量建立秩序 |
| **克制高于炫技** | 不用渐变装饰、不堆动画、不塞假数据——空着比填满好 |
| **触感反馈** | 每个可交互元素必须有细腻的 hover/active 过渡，让浏览者"感觉到"界面 |

---

## 2. 色彩系统

### 2.1 背景层级（由深到浅）

```
层级 0（页面底）  ──  --bg-deep         #060609
层级 1（主背景）  ──  --bg-primary      #0a0a10
层级 2（次级背景）──  --bg-secondary    #0f0f18
层级 3（卡片面）  ──  --bg-card         #141420
层级 4（卡片悬停）──  --bg-card-hover   #1a1a2a
```

**规则**：背景只在这 5 个值中选择，不创建新层级。

### 2.2 文字层级

```
正文  ──  --text-primary     #e8e8f0           opacity 1.00
次要  ──  --text-secondary   rgba(232,232,240,0.55)
辅助  ──  --text-tertiary    rgba(232,232,240,0.30)
```

**规则**：文字只用 opacity 区分层级，不另起色相。文字色始终基于 `#e8e8f0`。

### 2.3 边框

```
最弱分割  ──  --border-subtle   rgba(255,255,255,0.04)
默认边框  ──  --border-default  rgba(255,255,255,0.07)
```

### 2.4 强调色（唯一）

```
强调色    ──  --accent          #bfae8f    （温润金）
强调色暗  ──  --accent-dim      rgba(191,174,143,0.15)
强调色光  ──  --accent-glow     rgba(191,174,143,0.30)
```

**规则**：
- `--accent` 只用于：关键文字高亮、主按钮背景、数据数字、当前导航状态
- `--accent-dim` 只用于：选中背景、subtle 强调底纹
- `--accent-glow` 只用于：按钮阴影、光晕
- **禁止**从 accent 派生其他色相变体（如偏红金、偏绿金）

### 2.5 功能色

```
成功  ──  （不用）
错误  ──  （不用）
警告  ──  （不用）
```

**规则**：当前版本无表单无状态提示，不引入功能色。后续需要时再加。

### 2.6 色彩禁令

- 不出现纯白 `#fff` 或 `#ffffff`
- 不出现纯黑 `#000`
- 不出现紫色色相（hsl 260-300）
- 不出现高饱和色（saturation ≤ 30%）

---

## 3. 字体系统

### 3.1 字体族

| 角色 | 字体栈 | CSS 变量 |
|------|--------|----------|
| 标题/正文 | `'Inter', 'Noto Sans SC', -apple-system, sans-serif` | `--font-display` |
| 正文 | `'Inter', 'Noto Sans SC', -apple-system, sans-serif` | `--font-body` |
| 标签/编号 | `'SF Mono', 'JetBrains Mono', 'Fira Code', monospace` | `--font-mono` |

**规则**：display 和 body 用同一字体栈，通过字号/字重区分层级。

### 3.2 字号层级

| 层级 | 字号 | 字重 | 字间距 | 行高 | CSS 变量（建议） |
|------|------|------|--------|------|------------------|
| Hero | `clamp(52px, 7vw, 96px)` | 300 | `-0.02em` | 1.08 | — |
| H2 模块标题 | `36px` | 300 | `-0.015em` | 1.35 | — |
| H3 卡片标题 | `28px` | 400 | `-0.01em` | 1.3 | — |
| H4 小标题 | `22px` | 400 | `-0.01em` | 1.3 | — |
| Body | `16px` | 300 | `0` | 1.7 | — |
| Caption | `14px` | 300 | `0` | 1.7 | — |
| Mono 正文 | `13px` | 400 | `0.04em` | 1.5 | — |
| Mono 标签 | `11-12px` | 500 | `0.08-0.15em` | 1.4 | — |
| Mono 小字 | `10px` | 500 | `0.08-0.15em` | 1.4 | — |

### 3.3 字重使用

| 字重 | 用途 |
|------|------|
| 300 (Light) | 所有中文正文、大标题、描述文本 |
| 400 (Regular) | 卡片标题、Mono 正文 |
| 500 (Medium) | 所有 Mono 标签、导航项、按钮文字 |
| 600+ | **不用**——避免粗体破坏深色背景下的轻盈感 |

---

## 4. 间距系统

### 4.1 基准单位

**4px 基准**。所有间距必须能被 4 整除。

### 4.2 间距梯度

```
xs   —  4px     图标与文字间距
sm   —  8px     标签 gap
md   —  12px    元素内间距
lg   —  16px    按钮组 gap、CTA 间距
xl   —  24px    卡片内上下间距、模块标题下间距
2xl  —  32px    段落间距
3xl  —  48px    卡片 padding 垂直、大标题下间距
4xl  —  64px    Grid gap
5xl  —  80px    Section padding 水平
6xl  —  120px   大区块 gap
7xl  —  140px   Section padding 垂直
8xl  —  160px   特殊区块 padding 垂直
```

### 4.3 Section 模块间距

```
section padding:  140px 垂直 / 80px 水平
section 间不设额外 margin——靠 padding 自然留白
```

### 4.4 版心

```
--max-width: 1700px
左右 padding: 80px
实际内容区: 最大 1540px
```

---

## 5. 动画系统

### 5.1 Easing 曲线

| 名称 | 值 | 使用场景 |
|------|-----|----------|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | 元素出现、展开、hover 过渡（默认） |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | 大型场景切换、位置移动 |

### 5.2 Duration 节奏

| 时长 | 使用场景 |
|------|----------|
| 0.2s | 颜色/背景切换 |
| 0.25s | 文字 color 过渡 |
| 0.3s | 按钮 hover 反馈 |
| 0.4s | 卡片背景、边框过渡、Navbar 滚动状态切换 |
| 0.5s | 扩大/收缩（如 padding 微移） |
| 0.9s | 滚动揭示（scroll reveal） |
| 1.5s | 视频背景淡入 |

**规则**：
- hover 过渡统一 0.3-0.4s，不短于 0.2s（太急促）不长于 0.5s（拖沓）
- 入场动画统一 0.9s，使用 `--ease-out`
- 不写 `ease` / `ease-in-out` 裸字符串——始终引用变量或用 cubic-bezier

### 5.3 滚动揭示动画

```
初始状态:  opacity: 0; transform: translateY(40px)
进入视口:  opacity: 1; transform: translateY(0)
过渡:      0.9s cubic-bezier(0.16, 1, 0.3, 1)
触发时机:  元素进入视口 10%，rootMargin 上移 60px 提前触发
```

CSS 类：`.reveal` / `.reveal.visible`，由 IntersectionObserver 切换。

### 5.4 动画禁令

- 不写无限循环动画（除了视频背景）
- 不写 `@keyframes` 自定义关键帧（当前版本不需要）
- 不引入 GSAP / Anime.js 等动画库（IntersectionObserver 已足够）
- hover 不缩放（scale），只改颜色/背景/padding

---

## 6. 组件令牌

### 6.1 Button

```
Primary:
  bg:      var(--accent)
  color:   #0a0a10
  radius:  24px
  padding: 14-16px 垂直 / 32-40px 水平
  shadow:  0 4px 24px rgba(191,174,143,0.12)
  hover:   transform: scale(1.02)（仅主按钮）

Secondary:
  bg:      transparent
  border:  1px solid rgba(255,255,255,0.1)
  color:   var(--text-primary)
  radius:  24px
  hover:   border-color 变亮 → rgba(255,255,255,0.2)
```

### 6.2 Card

```
Projects 卡片:
  layout:  3 列 Grid (1fr 420px 1fr)
  border:  顶部 1px var(--border-subtle)
  padding: 48px 0
  hover:   背景 → rgba(255,255,255,0.015) + padding-left → 16px

Skills 卡片:
  layout:  3×2 Grid, 1px gap
  border:  外层 var(--border-subtle) 模拟分隔
  padding: 48px 40px
  hover:   背景 var(--bg-deep) → var(--bg-secondary)
```

### 6.3 Tag

```
bg:       rgba(255,255,255,0.03)
border:   1px var(--border-subtle)
radius:   4px
padding:  3-4px 10px
font:     var(--font-mono) 10px
```

### 6.4 Glass（Navbar 滚动态专用）

```
bg:               rgba(6,6,9,0.75)
backdrop-filter:  blur(24px)
shadow:           0 1px 0 rgba(255,255,255,0.04)
```

---

## 7. 禁止清单

| 禁止项 | 说明 |
|--------|------|
| 紫色渐变 | 任何 hsl(260-300) 色相 |
| Emoji 图标 | 所有 Unicode emoji |
| Material 阴影 | `0 8px 24px rgba(0,0,0,0.3)` 等厚阴影 |
| 圆角左 accent 卡片 | `border-left: 3px solid accent` + 圆角卡片组合 |
| 第二个强调色 | accent 只有一个值 `#bfae8f` |
| 纯白/纯黑 | text 不超过 `#e8e8f0`，bg 不浅于 `#060609` |
| 粗体字 | 字重上限 500 |
| 背景渐变动画 | 背景只做静态渐变，不动 |
| 伪元素装饰 | `::before` / `::after` 不做纯装饰用途 |
| CSS 动画库 | 不引入 animate.css / magic.css 等 |

---

## 8. CSS 变量速查

```css
:root {
  /* 背景 */
  --bg-deep:        #060609;
  --bg-primary:     #0a0a10;
  --bg-secondary:   #0f0f18;
  --bg-card:        #141420;
  --bg-card-hover:  #1a1a2a;

  /* 文字 */
  --text-primary:    #e8e8f0;
  --text-secondary:  rgba(232, 232, 240, 0.55);
  --text-tertiary:   rgba(232, 232, 240, 0.30);

  /* 边框 */
  --border-subtle:   rgba(255, 255, 255, 0.04);
  --border-default:  rgba(255, 255, 255, 0.07);

  /* 强调色 */
  --accent:       #bfae8f;
  --accent-dim:   rgba(191, 174, 143, 0.15);
  --accent-glow:  rgba(191, 174, 143, 0.30);

  /* 字体 */
  --font-display:  'Inter', 'Noto Sans SC', -apple-system, sans-serif;
  --font-body:     'Inter', 'Noto Sans SC', -apple-system, sans-serif;
  --font-mono:     'SF Mono', 'JetBrains Mono', 'Fira Code', monospace;

  /* 间距 */
  --max-width:  1700px;

  /* 动画 */
  --ease-out:     cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out:  cubic-bezier(0.65, 0, 0.35, 1);
}
```

---

## 9. 修订记录

| 日期 | 版本 | 变更 |
|------|------|------|
| 2026-06-19 | v2.0 | 重构为完整设计系统：新增间距梯度、动画令牌、组件令牌、CSS 变量速查 |
