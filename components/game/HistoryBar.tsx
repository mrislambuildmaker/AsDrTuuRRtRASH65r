"use client";

import { toggleRecentResults } from "@/lib/game/history";

export default function HistoryBar() {
  return (
    <div className="above-stage-history">
                <div className="history-pills-scroll" id="historyBar"></div>
                <button className="history-arrow-btn" id="historyArrowBtn" title="Recent Results" onClick={toggleRecentResults}>⌄</button>
            </div>
  );
}
