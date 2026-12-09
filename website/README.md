# KavitaInk website

The bilingual product website for [KavitaInk](https://github.com/yunyuyuan/KavitaInk), a lightweight Android Kavita reader designed for E Ink.

[English website](https://kavitaink.vercel.app/) | [简体中文](https://kavitaink.vercel.app/zh/)

English lives at `/`; Simplified Chinese lives at `/zh/`. Both are statically generated HTML pages. Interactive previews are illustrative, not screenshots of the Android app. No server, database, analytics service or external runtime API is required. Assets and fonts are included in the build.

## Local development

Use Node.js 22 LTS and pnpm 11.25.0 (pinned in `package.json`).

```sh
cd website
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. `pnpm build` runs Astro's type checker and writes the static site to `dist/`.

## Deploy on Vercel

Import **yunyuyuan/KavitaInk** as an existing GitHub repository. Select `website` as the **Root Directory** and **Astro** as the framework. The checked-in `vercel.json` configures the install command, build command and output directory:

- Install: `pnpm install --frozen-lockfile`
- Build: `pnpm build`
- Output: `dist`

The production project is `kavitaink`, with `SITE_URL=https://kavitaink.vercel.app`. The production branch is `main` and the root directory is `website`.

Set `SITE_URL` to the actual public origin, such as your assigned Vercel URL or custom domain, then redeploy. This enables canonical URLs, language alternates, the social image URL and sitemap entries. Do not include a path. No secrets are needed. Git pushes to the production branch can deploy automatically through Vercel's GitHub integration.

To make clean-URL behavior explicit, the project generates `/404.html`, `/robots.txt` and `/sitemap.xml`. An unknown page should receive Vercel's real 404 response, not a homepage rewrite.

## Content and assets

Edit both languages in `src/data/content.ts`; update the `version` constant when a new APK is released. The primary download links point to that verified version's APK, while the project links go to GitHub. The Android project does not depend on this website.

`src/components/Landing.astro` contains the shared page, `src/styles/global.css` the responsive design, and `src/scripts/site.ts` the small interaction layer. All essential content and links work without client-side rendering. Device frames and demos are web illustrations, not device compatibility claims.

The application icon comes from the parent repository. The manga landscape is original AI-generated artwork created for this website. No existing manga characters or pages are used. The sample novel passages are original. DM Sans and Space Grotesk are bundled through Fontsource under their included open-font licenses; see `public/licenses/`.

---

## 简体中文

KavitaInk 的双语产品落地页。英文首页 `/`，中文首页 `/zh/`。使用 Astro 输出静态 HTML，不需要后端、数据库或第三方运行时服务。字体和插画随构建部署；阅读器和下载队列为明确标注的交互示意，并非 App 实际截图。

本地开发：在 `website` 目录运行 `corepack enable`、`pnpm install --frozen-lockfile`、`pnpm dev`。使用 Node.js 22 LTS，pnpm 版本已锁定。`pnpm build` 检查类型并输出 `dist`。

Vercel 部署：导入 GitHub 仓库 `yunyuyuan/KavitaInk`，Root Directory 选择 `website`，框架选择 Astro。安装、构建和输出目录由 `vercel.json` 配好。把环境变量 `SITE_URL` 设成实际正式域名（含 `https://`，不带子路径），重新部署即可生成 canonical、语言关联链接、分享图片地址和 sitemap。不需要密钥。连接 GitHub 后可以随生产分支提交自动部署。

文案在 `src/data/content.ts`，新版本发布时更新 `version`，两种语言共用同一页面组件。插画为本站原创生成，小说例文为原创。App 图标来自主工程；字体使用开源 DM Sans 和 Space Grotesk，许可证位于 `public/licenses/`。网站与 Android 构建相互独立。
