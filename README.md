# Project-003-portfolio-website

## 项目概述
个人设计师作品集网站。深色系、高级克制的设计风格，展示个人经历、精选项目、能力优势与联系方式。

## 技术栈
- React 18 + Vite 6
- CSS 变量驱动设计系统
- Intersection Observer 滚动揭示动画
- Google Fonts (Inter + Noto Sans SC)

## 启动方式
```bash
npm install
npm run dev       # 开发服务器 → http://localhost:5173
npm run build     # 生产构建 → dist/
npm run preview   # 预览生产构建
```

## 目录结构
- `src/components/` — 页面组件（Navbar, Hero, About, Projects, Skills, Contact）
- `src/index.css` — 全局样式与 CSS 变量
- `public/` — 静态资源（视频、图片）
- `assets/` — 设计素材

## 页面结构
1. **Hero** — 全屏首页，视频背景 + 大标题 + 导航栏 + 联系按钮
2. **About** — 个人经历，头像 + 个人介绍 + 联系方式 + 项目数据统计
3. **Projects** — 精选项目，横向大卡片展示
4. **Skills** — 个人优势，3 列卡片网格
5. **Contact** — 底部联系方式，整屏收尾页

## 内容替换指南
- 头像：替换 `AboutSection.jsx` 中 avatarPlaceholder 为 `<img>`
- 项目图片：替换 `ProjectsSection.jsx` 中每个卡片的 previewPlaceholder
- 个人信息：修改各组件中的姓名、邮箱、社交账号等占位文本
- 视频背景：将视频文件放入 `public/` 并修改 `HeroSection.jsx` 中的 `src` 路径
- 数据统计：修改 `AboutSection.jsx` 中的 stats 数据

## 决策日志
| 日期 | 决策 | 原因 |
|------|------|------|
| 2026-06-19 | 使用纯 React + Vite，不引入路由/状态管理 | 单页滚动结构，无需额外复杂度 |
| 2026-06-19 | 使用 CSS 变量驱动全局样式 | 保持设计一致性，便于后续主题调整 |
| 2026-06-19 | Intersection Observer 替代 GSAP/Anime.js | 基础版本只需滚动揭示，减少依赖 |
| 2026-06-19 | 占位内容使用 "Designer Name" 等通用文案 | 用户未提供具体个人信息，预留替换点 |

## 待办
- [ ] 用户提供真实头像照片
- [ ] 用户提供项目截图/作品图片
- [ ] 用户提供真实个人信息（姓名、邮箱、社交链接）
- [ ] 用户提供视频背景素材
- [ ] 根据用户提供的截图和参考网站进行第二轮优化
