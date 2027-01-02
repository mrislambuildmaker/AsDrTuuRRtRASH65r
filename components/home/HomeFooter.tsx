import type { SheetName } from "./HomeSheet";
import styles from "./home.module.css";

export default function HomeFooter({ onOpen }: { onOpen: (name: SheetName) => void }) {
  return (
    <footer className={styles.footer}>
      <nav>
        <button onClick={() => onOpen("how")}>How to play</button>
        <button onClick={() => onOpen("facts")}>Facts</button>
        <button onClick={() => onOpen("faq")}>Questions</button>
      </nav>
      <p>Free demo. No deposit. No cash value.</p>
    </footer>
  );
}
