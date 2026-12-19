# Portfolio

我的个人主页与简历，基于 [Nuxt 4](https://nuxt.com) + Vue 3 + TypeScript + Tailwind CSS 构建，
静态预渲染（SSG）后部署在 GitHub Pages。

## 技术栈

- **Nuxt 4 / Vue 3**：文件式路由、组件化 Composition API、自动导入
- **TypeScript**：严格模式，简历数据与组件 props 全量类型化
- **Tailwind CSS 4**：CSS-first 配置，自定义缓动令牌
- **零动画库**：入场用 CSS keyframes（合成器执行，加载期间不掉帧），滚动显现用
  `IntersectionObserver` + CSS transition，均支持 `prefers-reduced-motion`
- **交互**：⌘K 命令面板（键盘导航 / 焦点管理）、滚动侦测导航高亮、滚动进度条、
  卡片指针聚光灯、一键复制邮箱

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开 <http://localhost:3000/portfolio/>。

## 更新简历内容

所有简历内容（个人信息、技能、项目、工作经历、教育经历）都集中在
[`app/data/resume.ts`](app/data/resume.ts)，改这一个文件即可，页面会自动渲染。

## 构建与部署

```bash
npm run generate  # 静态产物输出到 .output/public/
npm run preview   # 本地预览构建结果
```

推送到 `main` 分支后，GitHub Actions（[deploy.yml](.github/workflows/deploy.yml)）会自动
`nuxt generate` 并把 `.output/public` 部署到 GitHub Pages。

> 站点部署在项目页路径下，baseURL 在 `nuxt.config.ts` 中配置为 `/portfolio/`。
