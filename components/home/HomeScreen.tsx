"use client";

import { useState } from "react";
import HomeHeader from "./HomeHeader";
import HomeHero from "./HomeHero";
import HomeFooter from "./HomeFooter";
import HomeSheet, { type SheetName } from "./HomeSheet";
import styles from "./home.module.css";

const STEPS = [["1", "Pick points"], ["2", "Watch it climb"], ["3", "Cash out"]];

export default function HomeScreen() {
  const [sheet, setSheet] = useState<SheetName | null>(null);
  return (
    <div className={styles.page}>
      <HomeHeader onMenu={() => setSheet("how")} />
      <main className={styles.main}>
        <HomeHero />
        <ol className={styles.steps}>
          {STEPS.map(([n, label]) => (
            <li key={n} onClick={() => setSheet("how")}><b>{n}</b>{label}</li>
          ))}
        </ol>
      </main>
      <HomeFooter />
      {sheet && <HomeSheet name={sheet} onSelect={setSheet} onClose={() => setSheet(null)} />}
    </div>
  );
}
