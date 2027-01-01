"use client";

import HistoryBar from "./HistoryBar";
import RecentResultsPopover from "./RecentResultsPopover";
import GameStage from "./GameStage";
import ControlsGrid from "./ControlsGrid";

export default function GameTab() {
  return (
    <section id="tab-game" className="tab-view active">
      <div className="history-wrapper" onClick={(e) => e.stopPropagation()}>
        <HistoryBar />
        <RecentResultsPopover />
      </div>
      <GameStage />
      <ControlsGrid />
      <div className="bet-activity-bar" aria-label="Bet activity sections">
        <div className="bet-activity-item">LIVE BETS</div>
        <div className="bet-activity-item bet-activity-item-middle">MY BETS</div>
        <div className="bet-activity-item">TOP X</div>
      </div>
    </section>
  );
}
