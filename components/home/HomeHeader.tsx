import Link from "next/link";
import styles from "./home.module.css";

export default function HomeHeader({ onMenu }: { onMenu: () => void }) {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>✈ AVIATOR</div>
      <div className={styles.actions}>
        <Link href="/" className={styles.playSmall}>Play</Link>
        <button className={styles.round} aria-label="Menu" onClick={onMenu}>☰</button>
      </div>
    </header>
  );
}
