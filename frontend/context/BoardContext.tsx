"use client";

import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react";
import { initialBoardState } from "@/lib/dummyData";
import type { BoardState } from "@/lib/types";

export type BoardAction =
  | { type: "ADD_CARD"; columnId: string; title: string; details: string }
  | { type: "DELETE_CARD"; cardId: string }
  | { type: "RENAME_COLUMN"; columnId: string; title: string }
  | {
      type: "MOVE_CARD";
      cardId: string;
      fromColumnId: string;
      toColumnId: string;
      toIndex: number;
    };

let nextCardId = 1000;

export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case "ADD_CARD": {
      const title = action.title.trim();
      if (!title) return state;

      const id = `card-${nextCardId++}`;
      const column = state.columns.find((c) => c.id === action.columnId);
      if (!column) return state;

      return {
        ...state,
        cards: { ...state.cards, [id]: { id, title, details: action.details.trim() } },
        columns: state.columns.map((c) =>
          c.id === action.columnId ? { ...c, cardIds: [...c.cardIds, id] } : c,
        ),
      };
    }

    case "DELETE_CARD": {
      const remainingCards = { ...state.cards };
      delete remainingCards[action.cardId];
      return {
        ...state,
        cards: remainingCards,
        columns: state.columns.map((c) => ({
          ...c,
          cardIds: c.cardIds.filter((id) => id !== action.cardId),
        })),
      };
    }

    case "RENAME_COLUMN": {
      const title = action.title.trim();
      if (!title) return state;

      return {
        ...state,
        columns: state.columns.map((c) =>
          c.id === action.columnId ? { ...c, title } : c,
        ),
      };
    }

    case "MOVE_CARD": {
      const { cardId, fromColumnId, toColumnId, toIndex } = action;

      const columns = state.columns.map((c) => {
        if (c.id === fromColumnId) {
          return { ...c, cardIds: c.cardIds.filter((id) => id !== cardId) };
        }
        return c;
      });

      return {
        ...state,
        columns: columns.map((c) => {
          if (c.id === toColumnId) {
            const cardIds = c.cardIds.filter((id) => id !== cardId);
            cardIds.splice(toIndex, 0, cardId);
            return { ...c, cardIds };
          }
          return c;
        }),
      };
    }

    default:
      return state;
  }
}

interface BoardContextValue {
  state: BoardState;
  dispatch: Dispatch<BoardAction>;
}

const BoardContext = createContext<BoardContextValue | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(boardReducer, initialBoardState);
  return <BoardContext.Provider value={{ state, dispatch }}>{children}</BoardContext.Provider>;
}

export function useBoard(): BoardContextValue {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error("useBoard must be used within a BoardProvider");
  }
  return context;
}
