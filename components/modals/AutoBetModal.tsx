"use client";

import AmountField from "./AmountField";
import StrategyField from "./StrategyField";
import { closeAutoBetModal, scaleBaseAmount, startAutoBetFromModal, stopAutoBetFromModal, syncAutoModal } from "@/lib/game/autobet";

export default function AutoBetModal() {
  return (
    <div className="modal-backdrop" id="autoBetModal" onClick={closeAutoBetModal}>
      <div className="auto-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="auto-modal-header">
          <h3 id="autoModalTitle">Auto Bet — Card 1</h3>
          <button className="anchored-modal-close" onClick={closeAutoBetModal}>✕</button>
        </div>
        <div className="auto-modal-body">
          <AmountField id="autoBaseAmount" label="Bet Amount" min={1} value="1">
            <div className="ab-scale">
              <button onClick={() => scaleBaseAmount(0.5)}>½</button>
              <button onClick={() => scaleBaseAmount(2)}>2×</button>
            </div>
          </AmountField>

          <div className="ab-field">
            <div className="ab-label"><span>Number of Bets</span></div>
            <div className="ab-box">
              <input type="number" id="autoRoundsCount" defaultValue="0" min="0" />
              <span className="ab-suffix ab-infinity">∞</span>
            </div>
          </div>

          <div className="ab-field">
            <div className="ab-label"><span>Auto Claim Multiplier</span></div>
            <div className="ab-box">
              <input type="number" id="autoTargetMulti" defaultValue="1.80" step="0.05" min="1.05" />
              <span className="ab-suffix">×</span>
            </div>
          </div>

          <label className="ab-advanced">
            <span>Advanced</span>
            <input type="checkbox" id="autoAdvanced" defaultChecked onChange={syncAutoModal} />
            <span className="ab-switch" />
          </label>

          <div className="ab-advanced-box" id="autoAdvancedBox">
            <StrategyField target="win" label="On Win" />
            <StrategyField target="loss" label="On Loss" />
            <AmountField id="autoStopProfit" label="Stop on Profit" min={0} value="0" />
            <AmountField id="autoStopLoss" label="Stop on Loss" min={0} value="0" />
          </div>

          <div className="ab-footer">
            <button className="btn-secondary" id="autoStopBtn" onClick={stopAutoBetFromModal}>Stop</button>
            <button className="btn-primary-blue" id="autoStartBtn" onClick={startAutoBetFromModal}>Start Auto Bet</button>
          </div>
        </div>
      </div>
    </div>
  );
}
