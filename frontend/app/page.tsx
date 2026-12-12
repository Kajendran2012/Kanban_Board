import { Board } from "@/components/Board";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.heading}>Kanban Board</h1>
      </header>
      <Board />
    </main>
  );
}
