import BottomNav from "@/components/layout/BottomNav";
import styles from "./home.module.css";

export default function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <p>Free demo. No deposit. No cash value.</p>
      <BottomNav />
    </footer>
  );
}
