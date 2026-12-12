import { test, expect } from "@playwright/test";

test("renames a column and keeps the total column count at 5", async ({ page }) => {
  await page.goto("/");

  await page.getByTestId("column-title-col-1").click();
  const input = page.getByTestId("column-title-input-col-1");
  await input.fill("Renamed Column");
  await input.press("Enter");

  await expect(page.getByTestId("column-title-col-1")).toHaveText("Renamed Column");
  await expect(page.locator('[data-testid^="column-col-"]')).toHaveCount(5);
});

test("keeps the previous title when renamed to an empty string", async ({ page }) => {
  await page.goto("/");

  await page.getByTestId("column-title-col-1").click();
  const input = page.getByTestId("column-title-input-col-1");
  await input.fill("");
  await input.press("Enter");

  await expect(page.getByTestId("column-title-col-1")).toHaveText("Backlog");
});
