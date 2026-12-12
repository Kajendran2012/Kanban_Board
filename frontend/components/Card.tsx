"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useBoard } from "@/context/BoardContext";
import type { Card as CardType } from "@/lib/types";
import styles from "./Card.module.css";

export function Card({ card }: { card: CardType }) {
  const { dispatch } = useBoard();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${isDragging ? styles.dragging : ""}`}
      data-testid={`card-${card.id}`}
      {...attributes}
      {...listeners}
    >
      <div className={styles.header}>
        <h3 className={styles.title}>{card.title}</h3>
        <button
          type="button"
          className={styles.delete}
          aria-label={`Delete ${card.title}`}
          data-testid={`delete-card-${card.id}`}
          onClick={() => dispatch({ type: "DELETE_CARD", cardId: card.id })}
        >
          ×
        </button>
      </div>
      {card.details && <p className={styles.details}>{card.details}</p>}
    </div>
  );
}
