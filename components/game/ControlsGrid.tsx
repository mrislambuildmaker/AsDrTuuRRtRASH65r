import ControlPanel from "./ControlPanel";

export default function ControlsGrid() {
  return (
    <div className="controls-grid">
      <ControlPanel index={0} stake={1} quickAmounts={[20, 50, 100, 500]} />
      <ControlPanel index={1} stake={1} quickAmounts={[20, 50, 100, 500]} />
      <div className="bet-activity-bar" aria-label="Bet activity sections">
        <div className="bet-activity-item">LIVE BETS</div>
        <div className="bet-activity-item bet-activity-item-middle">MY BETS</div>
        <div className="bet-activity-item">TOP X</div>
      </div>
    </div>
  );
}
