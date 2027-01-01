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

    </section>
  );
}
