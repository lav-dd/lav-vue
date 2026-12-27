import type { App, Component } from "vue";
import { createRouter, type RouterHistory } from "vue-router";

// 見本のページは、ファイルを足すだけで目次に出る
const modules = import.meta.glob<Component>("./pages/*.vue", { import: "default", eager: true });

export const pages = Object.keys(modules).map((path) => path.slice("./pages/".length, -".vue".length));

export function setup(app: App, history: RouterHistory) {
  const router = createRouter({
    history,
    routes: [
      { path: "/", component: { render: () => null } },
      ...pages.map((name) => ({ path: `/${name}`, component: modules[`./pages/${name}.vue`]! })),
    ],
  });
  app.use(router);
  return router;
}
