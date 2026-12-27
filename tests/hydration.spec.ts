import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

// 見本のページは、サーバー側で作ったHTMLにVueがつながる。
// サーバーとブラウザで中身がずれると、Vueがコンソールにエラーを出す
for (const file of readdirSync("samples/pages")) {
  const name = file.replace(".vue", "");
  test(`${name}: サーバーで作ったHTMLとずれない`, async ({ page }) => {
    const messages: string[] = [];
    page.on("pageerror", (error) => messages.push(error.message));
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) messages.push(message.text());
    });
    await page.goto(`/${name}`, { waitUntil: "networkidle" });
    await expect(page.locator("main > *").first()).toBeAttached();
    expect(messages).toEqual([]);
  });
}
