import { test, expect } from "@playwright/test";

test("board renders with 5 columns and dummy data", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Kanban Board/);

  const columns = page.locator('[data-testid^="column-col-"]');
  await expect(columns).toHaveCount(5);

  await expect(page.getByTestId("column-title-col-1")).toHaveText("Backlog");
  await expect(page.getByTestId("card-card-1")).toBeVisible();
  await expect(page.getByTestId("card-card-1")).toContainText("Research competitor boards");
});
