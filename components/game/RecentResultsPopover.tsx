"use client";

import { closeRecentResults } from "@/lib/game/history";

export default function RecentResultsPopover() {
  return (
    <div className="recent-results-popover" id="recentResultsPopover">
      <div className="recent-results-header">
        <button
          type="button"
          className="recent-results-close"
          aria-label="Close recent results"
          onClick={closeRecentResults}
        >
          ✕
        </button>
      </div>
      <div className="recent-results-list" id="recentResultsList"></div>
    </div>
  );
}
