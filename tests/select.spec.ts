import { expect, test } from "@playwright/test";

test.beforeEach(({ page }) => page.goto("/select", { waitUntil: "networkidle" }));

test("選んだ値と変数が両方向でつながる", async ({ page }) => {
  const select = page.getByLabel("都道府県");
  await expect(select).toHaveValue("大阪府");
  await select.selectOption("東京都");
  await expect(page.getByRole("status")).toHaveText("東京都");
  await page.getByRole("button", { name: "福岡県にする" }).click();
  await expect(select).toHaveValue("福岡県");
});

test("値を決めていないときは、最初の項目を選ぶ", async ({ page }) => {
  await expect(page.getByLabel("個数")).toHaveValue("1");
  await expect(page.getByTestId("count")).toHaveText("1");
  await page.getByLabel("個数").selectOption("3個");
  await expect(page.getByTestId("count")).toHaveText("3");
  await expect(page.getByLabel("lg", { exact: true })).toHaveValue("東京都");
});
