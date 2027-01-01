"use client";

import StrategyBoxes from "./StrategyBoxes";
import { closeAutoBetModal, startAutoBetFromModal, stopAutoBetFromModal } from "@/lib/game/autobet";

export default function AutoBetModal() {
  return (
    <div className="modal-backdrop" id="autoBetModal" onClick={closeAutoBetModal}>
    <div className="auto-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="auto-modal-header">
            <h3 id="autoModalTitle">Auto Bet — Card 1</h3>
            <button className="anchored-modal-close" onClick={closeAutoBetModal}>✕</button>
        </div>
        <div className="auto-modal-body">
            <div className="field-group">
                <div className="field-label-row"><span>Base Bet Amount (PTS)</span><span>Min: 10</span></div>
                <input type="number" className="field-input" id="autoBaseAmount" defaultValue="50" min="10" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "9px" }}>
                <div className="field-group">
                    <div className="field-label-row"><span>Auto Claim Multi</span></div>
                    <input type="number" className="field-input" id="autoTargetMulti" defaultValue="1.80" step="0.05" min="1.05" />
                </div>
                <div className="field-group">
                    <div className="field-label-row"><span>Rounds (0=∞)</span></div>
                    <input type="number" className="field-input" id="autoRoundsCount" defaultValue="0" min="0" />
                </div>
            </div>
            <StrategyBoxes />
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "9px" }}>
                <div className="field-group">
                    <div className="field-label-row"><span>Stop on Profit</span></div>
                    <input type="number" className="field-input" id="autoStopProfit" defaultValue="0" min="0" />
                </div>
                <div className="field-group">
                    <div className="field-label-row"><span>Stop on Loss</span></div>
                    <input type="number" className="field-input" id="autoStopLoss" defaultValue="0" min="0" />
                </div>
            </div>
            <div className="modal-footer-btns">
                <button className="btn-secondary" id="autoStopBtn" onClick={stopAutoBetFromModal}>Stop</button>
                <button className="btn-primary-blue" id="autoStartBtn" onClick={startAutoBetFromModal}>Start Auto Bet</button>
            </div>
        </div>
    </div>
</div>
  );
}
