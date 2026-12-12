"use client";

import { useRef, useState } from "react";
import { useBoard } from "@/context/BoardContext";
import styles from "./ColumnTitle.module.css";

export function ColumnTitle({ columnId, title }: { columnId: string; title: string }) {
  const { dispatch } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  function startEditing() {
    setValue(title);
    setIsEditing(true);
  }

  function commit() {
    dispatch({ type: "RENAME_COLUMN", columnId, title: value });
    setIsEditing(false);
  }

  function cancel() {
    setValue(title);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        className={styles.input}
        data-testid={`column-title-input-${columnId}`}
        value={value}
        autoFocus
        onChange={(e) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") cancel();
        }}
      />
    );
  }

  return (
    <h2
      className={styles.title}
      data-testid={`column-title-${columnId}`}
      role="button"
      tabIndex={0}
      onClick={startEditing}
      onKeyDown={(e) => {
        if (e.key === "Enter") startEditing();
      }}
    >
      {title}
    </h2>
  );
}
