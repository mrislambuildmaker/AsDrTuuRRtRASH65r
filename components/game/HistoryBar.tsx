"use client";

import { toggleRecentResults } from "@/lib/game/history";

export default function HistoryBar() {
  return (
    <div className="above-stage-history">
      <div className="history-pills-scroll" id="historyBar"></div>
      <button
        className="history-arrow-btn"
        id="historyArrowBtn"
        title="Recent Results"
        aria-label="Toggle recent results"
        onClick={toggleRecentResults}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
