import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BoardProvider } from "@/context/BoardContext";
import { Card } from "./Card";

const sampleCard = { id: "card-x", title: "Sample title", details: "Sample details" };

describe("Card", () => {
  it("renders the title and details", () => {
    render(
      <BoardProvider>
        <Card card={sampleCard} />
      </BoardProvider>,
    );
    expect(screen.getByText("Sample title")).toBeInTheDocument();
    expect(screen.getByText("Sample details")).toBeInTheDocument();
  });

  it("has a delete button labeled for its own card", () => {
    render(
      <BoardProvider>
        <Card card={sampleCard} />
      </BoardProvider>,
    );
    expect(screen.getByTestId("delete-card-card-x")).toHaveAccessibleName("Delete Sample title");
  });
});
