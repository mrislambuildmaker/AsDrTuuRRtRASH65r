import Link from "next/link";
import styles from "./home.module.css";

export default function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>✈ AVIATOR</div>
      <nav>
        <Link href="/">Play</Link>
        <a href="#how">How to play</a>
        <a href="#facts">What you should know</a>
        <a href="#faq">Questions</a>
        <a href="#top">Back to top</a>
      </nav>
      <p>A free demo game. Play for fun.</p>
    </footer>
  );
}
