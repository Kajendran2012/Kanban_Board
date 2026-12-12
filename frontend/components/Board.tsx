"use client";

import { DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { BoardProvider, useBoard } from "@/context/BoardContext";
import type { BoardState } from "@/lib/types";
import { Column } from "./Column";
import styles from "./Board.module.css";

function findColumnForCard(state: BoardState, cardId: string) {
  return state.columns.find((column) => column.cardIds.includes(cardId));
}

function BoardInner() {
  const { state, dispatch } = useBoard();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const cardId = String(active.id);
    const overId = String(over.id);
    const fromColumn = findColumnForCard(state, cardId);
    if (!fromColumn) return;

    const isOverColumn = state.columns.some((column) => column.id === overId);
    const toColumn = isOverColumn
      ? state.columns.find((column) => column.id === overId)!
      : findColumnForCard(state, overId);
    if (!toColumn) return;

    const toIndex = isOverColumn ? toColumn.cardIds.length : toColumn.cardIds.indexOf(overId);
    if (fromColumn.id === toColumn.id && toColumn.cardIds.indexOf(cardId) === toIndex) return;

    dispatch({
      type: "MOVE_CARD",
      cardId,
      fromColumnId: fromColumn.id,
      toColumnId: toColumn.id,
      toIndex,
    });
  }

  return (
    <DndContext id="kanban-board" sensors={sensors} onDragEnd={handleDragEnd}>
      <div className={styles.board} data-testid="board">
        {state.columns.map((column) => (
          <Column key={column.id} column={column} />
        ))}
      </div>
    </DndContext>
  );
}

export function Board() {
  return (
    <BoardProvider>
      <BoardInner />
    </BoardProvider>
  );
}
