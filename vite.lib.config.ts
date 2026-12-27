import { cp, readdir } from "node:fs/promises";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { isCustomElement } from "./vite.config.ts";

// 配るファイルを dist に作る。型は、このあと vue-tsc が作る
export default defineConfig({
  plugins: [
    vue({ template: { compilerOptions: { isCustomElement } } }),
    {
      name: "copy-css",
      async writeBundle() {
        for (const file of await readdir("src")) {
          if (file.endsWith(".css")) await cp(`src/${file}`, `dist/${file}`);
        }
      },
    },
  ],
  build: {
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "index" },
    minify: false,
    rolldownOptions: { external: ["vue", /^lav-css\//] },
  },
});
