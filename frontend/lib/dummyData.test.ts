import { describe, expect, it } from "vitest";
import { initialBoardState } from "./dummyData";

describe("initialBoardState", () => {
  it("has exactly 5 columns", () => {
    expect(initialBoardState.columns).toHaveLength(5);
  });

  it("gives most columns at least one card", () => {
    const columnsWithCards = initialBoardState.columns.filter((c) => c.cardIds.length > 0);
    expect(columnsWithCards.length).toBeGreaterThanOrEqual(4);
  });

  it("has a matching card entry for every cardId referenced by a column", () => {
    for (const column of initialBoardState.columns) {
      for (const cardId of column.cardIds) {
        expect(initialBoardState.cards[cardId]).toBeDefined();
      }
    }
  });
});
