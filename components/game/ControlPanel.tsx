"use client";

import { openAutoBetModal, setManualMode } from "@/lib/game/autobet";
import { adjustEntry, handlePanelAction, setEntry } from "@/lib/game/panels";

type ControlPanelProps = { index: number; stake: number; quickAmounts: number[] };

export default function ControlPanel({ index, stake, quickAmounts }: ControlPanelProps) {
  return (
    <div className="control-panel">
                <div className="panel-top-bar">
                    <div className="mode-switch">
                        <button className="active" id={`modeManual${index}`} onClick={() => setManualMode(index)}>Manual</button>
                        <button id={`modeAuto${index}`} onClick={() => openAutoBetModal(index)}>Auto Bet</button>
                    </div>
                    <span className="autobet-badge" id={`autoBadge${index}`}>AUTO</span>
                </div>
                <div className="panel-main-row">
                    <div className="panel-left">
                        <div className="stepper">
                            <button onClick={() => adjustEntry(index, -10)}>−</button>
                            <input type="number" id={`entryInput${index}`} defaultValue="1.00" min="1" />
                            <button onClick={() => adjustEntry(index, 10)}>+</button>
                        </div>
                        <div className="quick-amounts">
                            {quickAmounts.map((amount) => (
                              <button key={amount} onClick={() => setEntry(index, amount)}>{amount.toFixed(2)}</button>
                            ))}
                        </div>
                    </div>
                    <button className="action-btn" id={`actionBtn${index}`} onClick={() => handlePanelAction(index)}>
                        <span>BET</span>
                        <span className="sub-val" id={`btnSub${index}`}>{stake} BDT</span>
                    </button>
                </div>
            </div>
  );
}
