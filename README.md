# Ricky Studio · Follow the Line

基于 React、TypeScript、Vite、React Router、GSAP 和 i18next 的本地作品集。入口为 `index.html`，旧版首页备份在 `legacy-home.html`。

## 启动

使用 Node.js 22.12 或更新版本。

```sh
npm ci
npm run dev
```

打开终端里 Vite 显示的 Local 地址。压缩包也附带构建产物，macOS 双击 `打开网站.command` 可用 Python 3 启动本地预览。生产构建使用 `npm run build`，用 `npm run preview` 检查 `dist/`。路由使用 URL hash，静态服务器无需配置路径回退。

## 内容和素材

- `src/main.tsx` 页面与交互组件
- `src/studio.css` 设计变量、布局和视觉状态
- `src/motion.tsx` 路径、滚动及拖动
- `src/i18n.ts` 共用中英文导航和语言切换。页内两版文案保存在各组件中。
- `src/projects.json` 原项目资料，`src/content.ts` 双语展示字段、类别、摄影地点及故事。
- `assets/portfolio/` 原始作品页。视频可按 `case-01.mp4` 至 `case-05.mp4` 放入此目录。
- `assets/photography/portrait.png` 真实个人照，`photo-01.png` 至 `photo-06.png` 为用户原始上传，未重新编码。最后两张相同，手记延续上传顺序，打印机按不同图像抽取。
- PDF 简历位于 `assets/photography/resume.pdf`，可以在 About 页面预览或下载。
- 摄影地点、故事、项目反思和未经确认的研究结果保留编辑位，使用原作品页作为已知过程资料。

首页、作品售卖机、摄影手记和联系页由独立资源和可交互元素组成。开场约 2.7 秒，同一会话一次，可跳过。系统减少动态效果时，显示静态线稿并缩短物件动画。

## About 与 Journal

- `src/AboutPage.tsx` 和 `src/JournalPage.tsx` 同时用于顶栏独立路由及首页内嵌区块。
- `src/editorialCopy.ts` 存放双语文案及参考图中的奖项文字。校园和证书图均有可更换的占位。
- `src/EditorialTrail.tsx` 让铅笔笔尖与 SVG 描线终点对齐，滚动反向时回退，系统减少动态时显示完整静态曲线。
- `src/HomePencil.tsx` 在首页点按铅笔后绘制跨章节的连续曲线。到达 About 后，滚动继续控制同一条曲线。
