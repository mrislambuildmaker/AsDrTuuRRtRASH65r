"use client";

import { setModalStrategy } from "@/lib/game/autobet";

export default function StrategyBoxes() {
  return (
    <>
      <>
      <div className="strategy-box">
                <div className="strategy-title">On Every Win</div>
                <div className="strategy-toggle">
                    <button id="winResetBtn" onClick={() => setModalStrategy("win", "reset")} className="active">Reset Bet Amount</button>
                    <button id="winPctBtn" onClick={() => setModalStrategy("win", "pct")}>Increase Bet %</button>
                </div>
                <div className="pct-row" id="winPctRow">
                    <input type="number" className="field-input" id="winPctInput" defaultValue="50" min="0" step="1" />
                    <span style={{ fontWeight: "800", fontSize: "1.05rem", color: "var(--text-muted)" }}>%</span>
                </div>
            </div>
<div className="strategy-box">
                <div className="strategy-title">On Every Loss</div>
                <div className="strategy-toggle">
                    <button id="lossResetBtn" onClick={() => setModalStrategy("loss", "reset")}>Reset Bet Amount</button>
                    <button id="lossPctBtn" onClick={() => setModalStrategy("loss", "pct")} className="active">Increase Bet %</button>
                </div>
                <div className="pct-row show" id="lossPctRow">
                    <input type="number" className="field-input" id="lossPctInput" defaultValue="100" min="0" step="1" />
                    <span style={{ fontWeight: "800", fontSize: "1.05rem", color: "var(--text-muted)" }}>%</span>
                </div>
            </div>
    </>
    </>
  );
}
