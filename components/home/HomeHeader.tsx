"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./home.module.css";

const LINKS = [["how", "How to play"], ["facts", "What you should know"], ["faq", "Questions"]];

export default function HomeHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <a href="#top" className={styles.logo}>✈ AVIATOR</a>
      <div className={styles.actions}>
        <Link href="/" className={styles.playSmall}>Play</Link>
        <button className={styles.menuButton} aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <nav className={styles.menu}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
