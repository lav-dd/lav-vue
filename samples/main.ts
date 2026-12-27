import { interceptLinks } from "lav-vue";
import { createApp, createSSRApp } from "vue";
import { createWebHistory } from "vue-router";
import { setup } from "./app";
import App from "./App.vue";

const root = document.getElementById("app")!;
// prerender.mjs で作ったページには、もう中身がある
const app = root.firstElementChild ? createSSRApp(App) : createApp(App);
const router = setup(app, createWebHistory());

interceptLinks(router);
router.isReady().then(() => app.mount(root));
