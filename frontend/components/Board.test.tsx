import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Board } from "./Board";
import { initialBoardState } from "@/lib/dummyData";

describe("Board", () => {
  it("renders exactly 5 columns with their dummy titles", () => {
    render(<Board />);
    const columns = screen.getAllByTestId(/^column-col-\d+$/);
    expect(columns).toHaveLength(5);
    for (const column of initialBoardState.columns) {
      expect(screen.getByTestId(`column-title-${column.id}`)).toHaveTextContent(column.title);
    }
  });

  it("renders every seeded card under the correct column", () => {
    render(<Board />);
    for (const column of initialBoardState.columns) {
      const columnEl = screen.getByTestId(`column-${column.id}`);
      for (const cardId of column.cardIds) {
        expect(columnEl.querySelector(`[data-testid="card-${cardId}"]`)).not.toBeNull();
      }
    }
  });
});
