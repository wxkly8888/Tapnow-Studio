# Tapnow Studio V2.6 (npm + Vite)

这个目录是从 `Tapnow Studio-V2.6.html` 拆分出来的可维护版本，现已升级为 **npm + Vite** 本地开发。

## 目录结构

- `index.html`：Vite 入口页面与 `#root`
- `src/main.jsx`：应用挂载入口
- `src/app.jsx`：主应用逻辑
- `src/components/`：组件目录（已拆出 `ArtisticProgress.jsx`）
- `src/utils/`：工具函数目录（模型、媒体、通用函数）
- `src/constants/`：常量目录（模型配置、提示词、画布参数）
- `src/styles.css`：全局样式

## 开发方式

1. 安装依赖：`npm install`
2. 启动开发：`npm run dev`
3. 生产构建：`npm run build`
4. 预览构建：`npm run preview`

## 说明

- 原有 Tailwind 与 Lucide 仍通过 CDN 引入。
- `marked` 已改为 npm 依赖并在代码中模块化导入。
