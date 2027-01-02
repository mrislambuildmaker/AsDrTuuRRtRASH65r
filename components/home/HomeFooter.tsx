"use client";

import { useRouter } from "next/navigation";
import BottomNav from "@/components/layout/BottomNav";
import styles from "./home.module.css";

export default function HomeFooter() {
  const router = useRouter();

  // Same bar as the game page. Its buttons control the game screen, so from here
  // we stop that handler and open the game on the chosen item instead.
  const openInGame = (e: React.MouseEvent) => {
    const button = (e.target as HTMLElement).closest("button");
    if (!button) return;
    e.stopPropagation();
    const item = button.textContent!.trim().toLowerCase().replace(/\s/g, "");
    router.push(item === "game" ? "/" : `/?open=${item}`);
  };

  return (
    <footer className={styles.footer} onClickCapture={openInGame}>
      <p>Free demo. No deposit. No cash value.</p>
      <BottomNav />
    </footer>
  );
}
