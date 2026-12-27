import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export const isCustomElement = (tag: string) => tag.startsWith("dads-");

// 見本のページ
export default defineConfig({
  root: "samples",
  plugins: [vue({ template: { compilerOptions: { isCustomElement } } })],
  resolve: { alias: { "lav-vue": fileURLToPath(new URL("src/index.ts", import.meta.url)) } },
  // サーバーで作ったHTMLとのずれを、ビルドしたページでもコンソールに出す
  define: { __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: true },
  build: { outDir: "../build/client", emptyOutDir: true },
});
