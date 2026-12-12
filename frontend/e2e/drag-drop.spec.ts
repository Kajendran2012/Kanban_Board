import { test, expect, type Page } from "@playwright/test";

async function dragCardToColumn(page: Page, cardTestId: string, columnId: string) {
  const source = page.getByTestId(cardTestId);
  const target = page.getByTestId(`column-droppable-${columnId}`);

  const sourceBox = await source.boundingBox();
  const targetBox = await target.boundingBox();
  if (!sourceBox || !targetBox) throw new Error("Could not measure drag source/target");

  await page.mouse.move(sourceBox.x + sourceBox.width / 2, sourceBox.y + sourceBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    sourceBox.x + sourceBox.width / 2 + 10,
    sourceBox.y + sourceBox.height / 2 + 10,
    { steps: 5 },
  );
  await page.mouse.move(
    targetBox.x + targetBox.width / 2,
    targetBox.y + targetBox.height / 2,
    { steps: 10 },
  );
  await page.mouse.up();
}

test("dragging a card moves it from one column to another", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByTestId("column-col-1").getByTestId("card-card-1")).toBeVisible();
  await expect(page.getByTestId("column-col-3").getByTestId("card-card-1")).toHaveCount(0);

  await dragCardToColumn(page, "card-card-1", "col-3");

  await expect(page.getByTestId("column-col-3").getByTestId("card-card-1")).toBeVisible();
  await expect(page.getByTestId("column-col-1").getByTestId("card-card-1")).toHaveCount(0);
});

for (let run = 1; run <= 3; run++) {
  test(`drag and drop has no console errors and is not flaky (run ${run})`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(String(err)));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");

    await dragCardToColumn(page, "card-card-3", "col-4");
    await expect(page.getByTestId("column-col-4").getByTestId("card-card-3")).toBeVisible();
    await expect(page.getByTestId("column-col-2").getByTestId("card-card-3")).toHaveCount(0);

    expect(errors).toEqual([]);
  });
}
