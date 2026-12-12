import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Board } from "./Board";

describe("Column (via Board)", () => {
  it("adds a new card to the correct column and shows it immediately", async () => {
    const user = userEvent.setup();
    render(<Board />);

    const column = screen.getByTestId("column-col-2");
    await user.click(within(column).getByTestId("add-card-button-col-2"));
    await user.type(within(column).getByTestId("add-card-title-input-col-2"), "A brand new card");
    await user.type(within(column).getByTestId("add-card-details-input-col-2"), "Some details");
    await user.click(within(column).getByTestId("add-card-submit-col-2"));

    expect(within(column).getByText("A brand new card")).toBeInTheDocument();
    expect(within(column).getByText("Some details")).toBeInTheDocument();
  });

  it("closes the add-card form without adding a card when cancelled", async () => {
    const user = userEvent.setup();
    render(<Board />);

    const column = screen.getByTestId("column-col-2");
    await user.click(within(column).getByTestId("add-card-button-col-2"));
    await user.type(within(column).getByTestId("add-card-title-input-col-2"), "Discard me");
    await user.click(within(column).getByText("Cancel"));

    expect(within(column).queryByText("Discard me")).not.toBeInTheDocument();
    expect(within(column).getByTestId("add-card-button-col-2")).toBeInTheDocument();
  });

  it("does not add a card when the title is empty", async () => {
    const user = userEvent.setup();
    render(<Board />);

    const column = screen.getByTestId("column-col-2");
    const cardsBefore = within(column).getAllByTestId(/^card-/).length;

    await user.click(within(column).getByTestId("add-card-button-col-2"));
    await user.click(within(column).getByTestId("add-card-submit-col-2"));

    const cardsAfter = within(column).queryAllByTestId(/^card-/).length;
    expect(cardsAfter).toBe(cardsBefore);
  });

  it("deletes a card immediately when its delete button is clicked", async () => {
    const user = userEvent.setup();
    render(<Board />);

    expect(screen.getByTestId("card-card-1")).toBeInTheDocument();
    await user.click(screen.getByTestId("delete-card-card-1"));
    expect(screen.queryByTestId("card-card-1")).not.toBeInTheDocument();
  });

  it("renames a column in place without changing the total column count", async () => {
    const user = userEvent.setup();
    render(<Board />);

    await user.click(screen.getByTestId("column-title-col-1"));
    const input = screen.getByTestId("column-title-input-col-1");
    await user.clear(input);
    await user.type(input, "Renamed Column{Enter}");

    expect(screen.getByTestId("column-title-col-1")).toHaveTextContent("Renamed Column");
    expect(screen.getAllByTestId(/^column-col-/)).toHaveLength(5);
  });

  it("keeps the previous title when renamed to an empty string", async () => {
    const user = userEvent.setup();
    render(<Board />);

    await user.click(screen.getByTestId("column-title-col-1"));
    const input = screen.getByTestId("column-title-input-col-1");
    await user.clear(input);
    await user.keyboard("{Enter}");

    expect(screen.getByTestId("column-title-col-1")).toHaveTextContent("Backlog");
  });

  it("discards the edit when Escape is pressed", async () => {
    const user = userEvent.setup();
    render(<Board />);

    await user.click(screen.getByTestId("column-title-col-1"));
    const input = screen.getByTestId("column-title-input-col-1");
    await user.clear(input);
    await user.type(input, "Should not be saved");
    await user.keyboard("{Escape}");

    expect(screen.getByTestId("column-title-col-1")).toHaveTextContent("Backlog");
  });

  it("enters edit mode when the title is focused and Enter is pressed", async () => {
    const user = userEvent.setup();
    render(<Board />);

    screen.getByTestId("column-title-col-1").focus();
    await user.keyboard("{Enter}");

    expect(screen.getByTestId("column-title-input-col-1")).toBeInTheDocument();
  });
});
