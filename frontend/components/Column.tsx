"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useBoard } from "@/context/BoardContext";
import type { Column as ColumnType } from "@/lib/types";
import { Card } from "./Card";
import { ColumnTitle } from "./ColumnTitle";
import { AddCardForm } from "./AddCardForm";
import styles from "./Column.module.css";

export function Column({ column }: { column: ColumnType }) {
  const { state } = useBoard();
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <section className={styles.column} data-testid={`column-${column.id}`}>
      <ColumnTitle columnId={column.id} title={column.title} />
      <SortableContext items={column.cardIds} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={`${styles.cardList} ${isOver ? styles.cardListOver : ""}`}
          data-testid={`column-droppable-${column.id}`}
        >
          {column.cardIds.length === 0 && (
            <p className={styles.empty}>No cards yet</p>
          )}
          {column.cardIds.map((cardId) => (
            <Card key={cardId} card={state.cards[cardId]} />
          ))}
        </div>
      </SortableContext>
      <AddCardForm columnId={column.id} />
    </section>
  );
}
