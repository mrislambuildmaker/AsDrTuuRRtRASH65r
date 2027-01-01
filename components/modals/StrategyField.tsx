"use client";

import { setModalStrategy } from "@/lib/game/autobet";

export default function StrategyField({ target, label }: { target: "win" | "loss"; label: string }) {
  return (
    <div className="ab-field">
      <div className="ab-label"><span>{label}</span></div>
      <div className="ab-row ab-strategy">
        <div className="ab-segment">
          <button id={`${target}ResetBtn`} className="active" onClick={() => setModalStrategy(target, "reset")}>Reset</button>
          <button id={`${target}PctBtn`} onClick={() => setModalStrategy(target, "pct")}>Increase by:</button>
        </div>
        <div className="ab-box">
          <input type="number" id={`${target}PctInput`} defaultValue="0" min="0" disabled />
          <span className="ab-suffix">%</span>
        </div>
      </div>
    </div>
  );
}
