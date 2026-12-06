# Portfolio

我的个人主页与简历，基于 [Astro](https://astro.build) + TypeScript + Tailwind CSS 构建，部署在 GitHub Pages。

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开 <http://localhost:4321>。

## 更新简历内容

所有简历内容（个人信息、技能、项目、工作经历、教育经历）都集中在
[`src/data/resume.ts`](src/data/resume.ts)，改这一个文件即可，页面会自动渲染。

## 构建与部署

```bash
npm run build    # 产物输出到 dist/
npm run preview  # 本地预览构建结果
```

推送到 `main` 分支后，GitHub Actions（[deploy.yml](.github/workflows/deploy.yml)）会自动构建并部署到 GitHub Pages。

> 如果是项目页（非 `<用户名>.github.io` 仓库），记得在 `astro.config.mjs` 中设置
> `site` 和 `base`。
