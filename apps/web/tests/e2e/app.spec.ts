import { expect, test } from "@playwright/test";

test("public home loads", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "EkJaga AI" })).toBeVisible();
  await expect(page.getByRole("link", { name: /start chat/i })).toBeVisible();
});
