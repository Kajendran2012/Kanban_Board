import { describe, expect, it } from "vitest";
import { boardReducer } from "./BoardContext";
import type { BoardState } from "@/lib/types";

function makeState(): BoardState {
  return {
    columns: [
      { id: "col-a", title: "Column A", cardIds: ["card-1", "card-2"] },
      { id: "col-b", title: "Column B", cardIds: [] },
    ],
    cards: {
      "card-1": { id: "card-1", title: "First", details: "First details" },
      "card-2": { id: "card-2", title: "Second", details: "Second details" },
    },
  };
}

describe("boardReducer", () => {
  it("ADD_CARD appends a new card to the target column", () => {
    const state = makeState();
    const next = boardReducer(state, {
      type: "ADD_CARD",
      columnId: "col-b",
      title: "New card",
      details: "Some details",
    });

    const colB = next.columns.find((c) => c.id === "col-b")!;
    expect(colB.cardIds).toHaveLength(1);
    const newCardId = colB.cardIds[0];
    expect(next.cards[newCardId].title).toBe("New card");
    expect(next.cards[newCardId].details).toBe("Some details");
  });

  it("ADD_CARD is a no-op when the title is empty or whitespace", () => {
    const state = makeState();
    const next = boardReducer(state, {
      type: "ADD_CARD",
      columnId: "col-b",
      title: "   ",
      details: "",
    });
    expect(next).toBe(state);
  });

  it("DELETE_CARD removes the card from its column and from the cards map", () => {
    const state = makeState();
    const next = boardReducer(state, { type: "DELETE_CARD", cardId: "card-1" });

    expect(next.cards["card-1"]).toBeUndefined();
    const colA = next.columns.find((c) => c.id === "col-a")!;
    expect(colA.cardIds).toEqual(["card-2"]);
  });

  it("RENAME_COLUMN updates only the targeted column's title", () => {
    const state = makeState();
    const next = boardReducer(state, {
      type: "RENAME_COLUMN",
      columnId: "col-a",
      title: "Renamed",
    });

    expect(next.columns.find((c) => c.id === "col-a")!.title).toBe("Renamed");
    expect(next.columns.find((c) => c.id === "col-b")!.title).toBe("Column B");
    expect(next.columns).toHaveLength(2);
  });

  it("RENAME_COLUMN is a no-op when the new title is empty", () => {
    const state = makeState();
    const next = boardReducer(state, {
      type: "RENAME_COLUMN",
      columnId: "col-a",
      title: "   ",
    });
    expect(next).toBe(state);
  });

  it("MOVE_CARD moves a card from its source column to the target column", () => {
    const state = makeState();
    const next = boardReducer(state, {
      type: "MOVE_CARD",
      cardId: "card-1",
      fromColumnId: "col-a",
      toColumnId: "col-b",
      toIndex: 0,
    });

    expect(next.columns.find((c) => c.id === "col-a")!.cardIds).toEqual(["card-2"]);
    expect(next.columns.find((c) => c.id === "col-b")!.cardIds).toEqual(["card-1"]);
  });

  it("MOVE_CARD reorders within the same column", () => {
    const state = makeState();
    const next = boardReducer(state, {
      type: "MOVE_CARD",
      cardId: "card-2",
      fromColumnId: "col-a",
      toColumnId: "col-a",
      toIndex: 0,
    });

    expect(next.columns.find((c) => c.id === "col-a")!.cardIds).toEqual(["card-2", "card-1"]);
  });
});
