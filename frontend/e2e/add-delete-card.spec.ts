import { test, expect } from "@playwright/test";

test("adds a new card to a column and then deletes it", async ({ page }) => {
  await page.goto("/");

  const column = page.getByTestId("column-col-2");
  await column.getByTestId("add-card-button-col-2").click();
  await column.getByTestId("add-card-title-input-col-2").fill("E2E test card");
  await column.getByTestId("add-card-details-input-col-2").fill("Added by Playwright");
  await column.getByTestId("add-card-submit-col-2").click();

  await expect(column.getByText("E2E test card")).toBeVisible();

  const newCard = column.locator('[data-testid^="card-"]', { hasText: "E2E test card" });
  const deleteButton = newCard.getByRole("button", { name: /delete/i });
  await deleteButton.click();

  await expect(column.getByText("E2E test card")).toHaveCount(0);
});

test("does not add a card when the title is left empty", async ({ page }) => {
  await page.goto("/");

  const column = page.getByTestId("column-col-2");
  const cardCountBefore = await column.locator('[data-testid^="card-"]').count();

  await column.getByTestId("add-card-button-col-2").click();
  await column.getByTestId("add-card-submit-col-2").click();

  const cardCountAfter = await column.locator('[data-testid^="card-"]').count();
  expect(cardCountAfter).toBe(cardCountBefore);
});
