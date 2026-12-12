import type { BoardState, Card, Column } from "./types";

const card = (id: string, title: string, details: string): Card => ({
  id,
  title,
  details,
});

export const initialBoardState: BoardState = {
  columns: [
    { id: "col-1", title: "Backlog", cardIds: ["card-1", "card-2"] },
    { id: "col-2", title: "To Do", cardIds: ["card-3"] },
    { id: "col-3", title: "In Progress", cardIds: ["card-4"] },
    { id: "col-4", title: "Review", cardIds: ["card-5"] },
    { id: "col-5", title: "Done", cardIds: ["card-6", "card-7"] },
  ] satisfies Column[],
  cards: {
    "card-1": card("card-1", "Research competitor boards", "Look at Trello, Linear, and Asana for layout ideas."),
    "card-2": card("card-2", "Define column names", "Decide on the 5 stages that fit our workflow."),
    "card-3": card("card-3", "Design card component", "Title, details, and a delete affordance."),
    "card-4": card("card-4", "Build drag and drop", "Cards should move smoothly between columns."),
    "card-5": card("card-5", "Review color palette", "Check navy, blue, purple, yellow, and gray contrast."),
    "card-6": card("card-6", "Set up project", "Next.js app scaffolded with testing tools."),
    "card-7": card("card-7", "Write AGENTS.md", "Captured the business and technical requirements."),
  },
};
