import { createSSRApp } from "vue";
import { createMemoryHistory } from "vue-router";
import { renderToString } from "vue/server-renderer";
import { pages, setup } from "./app";
import App from "./App.vue";

export const paths = ["/", ...pages.map((page) => `/${page}`)];

export async function render(path: string) {
  const app = createSSRApp(App);
  const router = setup(app, createMemoryHistory());
  await router.push(path);
  return renderToString(app);
}
