import { expect, test } from "@playwright/test";

/** ページを読み直すと消える印を付ける */
const mark = (page: import("@playwright/test").Page) =>
  page.evaluate(() => document.documentElement.setAttribute("data-mark", ""));
const marked = "html[data-mark]";

test("ふつうのリンクでも、ページを読み直さずに移動する", async ({ page }) => {
  await page.goto("/button", { waitUntil: "networkidle" });
  await mark(page);
  await page.getByRole("link", { name: "breadcrumb", exact: true }).click();
  await expect(page.getByRole("navigation", { name: "現在位置" })).toBeVisible();
  await expect(page).toHaveURL("/breadcrumb");
  await expect(page.locator(marked)).toHaveCount(1);
  await page.goBack();
  await expect(page.getByRole("button", { name: "増やす" })).toBeVisible();
});

test("ルートにないページへのリンクは、ブラウザが開く", async ({ page }) => {
  await page.goto("/link", { waitUntil: "networkidle" });
  await mark(page);
  await page
    .getByRole("link", { name: "アカウントの設定" })
    .evaluate((link: HTMLAnchorElement) => (link.href = "/images/avatar.svg"));
  await page.getByRole("link", { name: "アカウントの設定" }).click();
  await expect(page).toHaveURL("/images/avatar.svg");
  await expect(page.locator(marked)).toHaveCount(0);
});
