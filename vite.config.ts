import { defineConfig } from "vitest/config";

// 部署在 GitHub Pages 的项目子路径下（/BA-Briefing/），资源一律用相对路径
export default defineConfig(({ mode }) => {
  // Pages 由 GitHub Actions 构建。本机可用 npm run build -- --mode pages 验证同一界面。
  const localOptics = process.env.GITHUB_ACTIONS !== "true" && mode !== "pages";
  return {
    // 解压库只在导入 Worker 中使用。提前预构建，避免第一次拖入时 Vite 刷新页面。
    optimizeDeps: { include: ["fflate"] },
    define: { "import.meta.env.VITE_LOCAL_OPTICS": localOptics },
    plugins: [{
      name: "local-optics",
      transformIndexHtml(html) {
        return localOptics ? html : html.replace(/<!-- local-optics -->[\s\S]*?<!-- \/local-optics -->/g, "");
      },
    }],
    base: "./",
    build: {
      target: "es2022",
      // three.js 本身约 700 KB（压缩后约 180 KB），拆不开
      chunkSizeWarningLimit: 800,
    },
    worker: { format: "es" },
    test: {
      include: ["tests/**/*.test.ts"],
      environment: "node",
    },
  };
});
