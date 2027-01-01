import { initAudio } from "./audio";
import { $, input } from "./dom";
import { updatePanelUI, updatePointsDisplay } from "./panels";
import { game, type Strategy } from "./state";
import { showToast } from "./ui";

let activeIdx = 0;
let draft: { win: Strategy; loss: Strategy } = { win: "reset", loss: "reset" };

function setAutoActive(idx: number, auto: boolean) {
  $(`modeAuto${idx}`).classList.toggle("active", auto);
  $(`modeManual${idx}`).classList.toggle("active", !auto);
}

export function setManualMode(idx: number) { setAutoActive(idx, false); }

const advancedOn = () => input("autoAdvanced").checked;

export function syncAutoModal() {
  (["win", "loss"] as const).forEach((t) => {
    const isReset = draft[t] === "reset";
    $(`${t}ResetBtn`).classList.toggle("active", isReset);
    $(`${t}PctBtn`).classList.toggle("active", !isReset);
    input(`${t}PctInput`).disabled = isReset;
  });
  ["autoBaseAmount", "autoStopProfit", "autoStopLoss"].forEach((id) => {
    $(`${id}Total`).textContent = `${(parseFloat(input(id).value) || 0).toFixed(2)} PTS`;
  });
  $("autoAdvancedBox").hidden = !advancedOn();
}

export function scaleBaseAmount(factor: number) {
  const next = Math.max(1, (parseFloat(input("autoBaseAmount").value) || 1) * factor);
  input("autoBaseAmount").value = String(+next.toFixed(2));
  syncAutoModal();
}

export function setModalStrategy(target: "win" | "loss", mode: Strategy) {
  draft[target] = mode;
  syncAutoModal();
}

export function openAutoBetModal(idx: number) {
  activeIdx = idx;
  const auto = game.panels[idx].auto;
  draft = { win: auto.onWinMode, loss: auto.onLossMode };
  $("autoModalTitle").textContent = `Auto Bet — Card ${idx + 1}`;
  input("autoBaseAmount").value = String(auto.baseAmount);
  input("autoTargetMulti").value = String(auto.targetMulti);
  input("autoRoundsCount").value = String(auto.remainingRounds);
  input("winPctInput").value = String(auto.onWinPct);
  input("lossPctInput").value = String(auto.onLossPct);
  input("autoStopProfit").value = String(auto.stopProfit);
  input("autoStopLoss").value = String(auto.stopLoss);
  syncAutoModal();
  $("autoStartBtn").textContent = auto.enabled ? "Update Auto Bet" : "Start Auto Bet";
  $("autoBetModal").classList.add("show");
}

export function closeAutoBetModal() { $("autoBetModal").classList.remove("show"); }

const num = (id: string, min: number, fallback: number) => Math.max(min, parseFloat(input(id).value) || fallback);

export function startAutoBetFromModal() {
  initAudio();
  const idx = activeIdx;
  const p = game.panels[idx];
  const auto = p.auto;
  if (p.state === "queued" && game.gameState === "WAITING") { game.points += p.stake; p.state = "idle"; }

  auto.enabled = true;
  auto.baseAmount = num("autoBaseAmount", 1, 1);
  auto.currentAmount = auto.baseAmount;
  auto.targetMulti = num("autoTargetMulti", 1.05, 1.5);
  auto.remainingRounds = Math.max(0, parseInt(input("autoRoundsCount").value) || 0);
  auto.onWinMode = advancedOn() ? draft.win : "reset";
  auto.onWinPct = num("winPctInput", 0, 0);
  auto.onLossMode = advancedOn() ? draft.loss : "reset";
  auto.onLossPct = num("lossPctInput", 0, 0);
  auto.stopProfit = advancedOn() ? num("autoStopProfit", 0, 0) : 0;
  auto.stopLoss = advancedOn() ? num("autoStopLoss", 0, 0) : 0;
  auto.sessionNet = 0;

  input(`entryInput${idx}`).value = String(auto.currentAmount);
  setAutoActive(idx, true);
  if (game.gameState === "WAITING") queueAutoBetForRound(idx);
  updatePointsDisplay();
  updatePanelUI(idx);
  closeAutoBetModal();
  showToast(`Card ${idx + 1} Auto Bet Started`);
}

export function stopAutoBet(idx: number, reason = "Auto Bet Stopped") {
  const p = game.panels[idx];
  p.auto.enabled = false;
  if (p.state === "queued" && game.gameState === "WAITING") { game.points += p.stake; p.state = "idle"; updatePointsDisplay(); }
  setAutoActive(idx, false);
  updatePanelUI(idx);
  showToast(`Card ${idx + 1}: ${reason}`);
}

export function stopAutoBetFromModal() {
  stopAutoBet(activeIdx);
  closeAutoBetModal();
}

export function queueAutoBetForRound(idx: number) {
  const p = game.panels[idx];
  const auto = p.auto;
  if (!auto.enabled || p.state !== "idle") return;
  if (auto.stopProfit > 0 && auto.sessionNet >= auto.stopProfit) return stopAutoBet(idx, "Stop on Profit Reached");
  if (auto.stopLoss > 0 && Math.abs(Math.min(0, auto.sessionNet)) >= auto.stopLoss) return stopAutoBet(idx, "Stop on Loss Reached");
  if (game.points < auto.currentAmount) return stopAutoBet(idx, "Insufficient Points");
  p.stake = auto.currentAmount;
  p.state = "queued";
  game.points -= p.stake;
  input(`entryInput${idx}`).value = p.stake.toFixed(0);
  updatePointsDisplay();
}

export function applyAutoStrategy(idx: number, won: boolean, netDelta: number) {
  const auto = game.panels[idx].auto;
  if (!auto.enabled) return;
  auto.sessionNet += netDelta;
  const mode = won ? auto.onWinMode : auto.onLossMode;
  const pct = won ? auto.onWinPct : auto.onLossPct;
  auto.currentAmount = mode === "reset" ? auto.baseAmount : Math.max(1, +(auto.currentAmount * (1 + pct / 100)).toFixed(2));
  if (auto.remainingRounds > 0) {
    auto.remainingRounds -= 1;
    if (auto.remainingRounds <= 0) return stopAutoBet(idx, "Completed Target Rounds");
  }
  input(`entryInput${idx}`).value = auto.currentAmount.toFixed(0);
}
