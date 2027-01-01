export type Strategy = "reset" | "pct";
export type Panel = {
  state: "idle" | "queued" | "active";
  stake: number;
  auto: {
    enabled: boolean; baseAmount: number; currentAmount: number; targetMulti: number; remainingRounds: number;
    stopProfit: number; stopLoss: number; sessionNet: number;
    onWinMode: Strategy; onWinPct: number; onLossMode: Strategy; onLossPct: number;
  };
};

export const WAIT_DURATION = 12000;
export const MIN_BET = 1;
export const MAX_BET = 10000;

const createPanel = (stake: number, targetMulti: number): Panel => ({
  state: "idle",
  stake,
  auto: { enabled: false, baseAmount: stake, currentAmount: stake, targetMulti, remainingRounds: 0, stopProfit: 0, stopLoss: 0, sessionNet: 0, onWinMode: "reset", onWinPct: 0, onLossMode: "reset", onLossPct: 0 },
});

const createState = () => ({
  points: 5000,
  gameState: "WAITING" as "WAITING" | "FLYING" | "CRASHED",
  roundNumber: 1,
  multiplier: 1,
  crashPoint: 2,
  flightStartTime: 0,
  waitStartTime: 0,
  stageSlideIndex: 0,
  wave: { phase: 0, speed: 0.5, ampY: 3.5, ampX: 2, last: 0 },
  history: [1.45, 3.12, 1.08, 12.4, 2.05, 1.88, 5.6, 1.21, 2.74, 1.62],
  myLogs: [] as { time: string; stake: number; multi: number; won: boolean; result: number }[],
  roundsPlayed: 0,
  bestMulti: 0,
  rewardsClaimed: { daily: false, flight: false },
  panels: [createPanel(1, 1.8), createPanel(1, 2)],
});

export let game = createState();
export function resetState() { game = createState(); }
