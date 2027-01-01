"use client";

import { closeRecentResults } from "@/lib/game/history";

export default function RecentResultsPopover() {
  return (
    <div className="recent-results-popover" id="recentResultsPopover">
                <div className="recent-results-header">
                    <span>Recent Results (Last 10)</span>
                    <span style={{ cursor: "pointer" }} onClick={closeRecentResults}>✕</span>
                </div>
                <div className="recent-results-list" id="recentResultsList"></div>
            </div>
  );
}
