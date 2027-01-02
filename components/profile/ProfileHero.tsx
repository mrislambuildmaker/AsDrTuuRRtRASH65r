"use client";

import { useEffect, useState } from "react";
import { loadRewards } from "@/lib/rewardStore";
import styles from "./profile.module.css";

const TIERS = ["Bronze", "Silver", "Gold", "Platinum"];

// One step for every 100 demo points played in this browser.
function levelName(wagered: number) {
  const step = Math.min(TIERS.length * 5 - 1, Math.floor(wagered / 100));
  return `${TIERS[Math.floor(step / 5)]} ${(step % 5) + 1}`;
}

function Chip({ className }: { className: string }) {
  return (
    <svg className={`${styles.chip} ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="#e50539" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#fff" strokeWidth="13" strokeDasharray="21 22" />
      <circle cx="50" cy="50" r="30" fill="#9f0327" stroke="#ff8aa0" strokeWidth="2" />
      <text x="50" y="62" textAnchor="middle" fontSize="34" fill="#fff">✈</text>
    </svg>
  );
}

export default function ProfileHero() {
  const [level, setLevel] = useState("Bronze 1");

  useEffect(() => {
    const timer = setTimeout(() => setLevel(levelName(loadRewards().wagered)), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={styles.hero}>
      <Chip className={styles.chipTop} />
      <Chip className={styles.chipLeft} />
      <Chip className={styles.chipRight} />
      <span className={styles.avatar}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6M6 19c1-3 3-4 6-4s5 1 6 4" />
        </svg>
      </span>
      <h2>Guest Player</h2>
      <span className={styles.level}><i />{level}</span>
    </section>
  );
}
