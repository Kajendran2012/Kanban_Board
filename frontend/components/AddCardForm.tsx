"use client";

import { useState } from "react";
import { useBoard } from "@/context/BoardContext";
import styles from "./AddCardForm.module.css";

export function AddCardForm({ columnId }: { columnId: string }) {
  const { dispatch } = useBoard();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  function reset() {
    setTitle("");
    setDetails("");
    setIsOpen(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch({ type: "ADD_CARD", columnId, title, details });
    reset();
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        className={styles.openButton}
        data-testid={`add-card-button-${columnId}`}
        onClick={() => setIsOpen(true)}
      >
        + Add a card
      </button>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} data-testid={`add-card-form-${columnId}`}>
      <input
        className={styles.input}
        placeholder="Card title"
        aria-label="Card title"
        data-testid={`add-card-title-input-${columnId}`}
        value={title}
        autoFocus
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className={styles.textarea}
        placeholder="Details (optional)"
        aria-label="Card details"
        data-testid={`add-card-details-input-${columnId}`}
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />
      <div className={styles.actions}>
        <button type="submit" className={styles.submit} data-testid={`add-card-submit-${columnId}`}>
          Add card
        </button>
        <button type="button" className={styles.cancel} onClick={reset}>
          Cancel
        </button>
      </div>
    </form>
  );
}
