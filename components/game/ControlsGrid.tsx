import ControlPanel from "./ControlPanel";

export default function ControlsGrid() {
  return (
    <div className="controls-grid">
      <ControlPanel index={0} stake={50} quickAmounts={[20, 50, 100, 500]} />
      <ControlPanel index={1} stake={100} quickAmounts={[50, 100, 250, 1000]} />
    </div>
  );
}
