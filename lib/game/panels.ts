import { initAudio, playTone } from "./audio";
import { applyAutoStrategy, stopAutoBet } from "./autobet";
import { $, input } from "./dom";
import { recordLog } from "./history";
import { game, MAX_BET, MIN_BET } from "./state";
import { showToast } from "./ui";

export function updatePointsDisplay() { $("totalPoints").textContent = game.points.toFixed(2); }

export function updatePanelUI(idx: number) {
  const p = game.panels[idx];
  const btn = $(`actionBtn${idx}`);
  const label = btn.firstElementChild as HTMLElement;
  const sub = $(`btnSub${idx}`);
  const badge = $(`autoBadge${idx}`);
  const inputVal = parseFloat(input(`entryInput${idx}`).value) || 1;

  badge.classList.toggle("active", p.auto.enabled);
  if (p.auto.enabled) {
    badge.textContent = p.auto.remainingRounds > 0 ? `${p.auto.remainingRounds} left` : "∞";
  }

  btn.className = "action-btn";
  if (p.state === "idle") {
    if (p.auto.enabled) {
      btn.classList.add("auto-running");
      label.textContent = "STOP AUTO";
      sub.textContent = `${p.auto.currentAmount.toFixed(2)} BDT`;
    } else {
      label.textContent = "BET";
      sub.textContent = `${inputVal.toFixed(2)} BDT`;
    }
  } else if (p.state === "queued") {
    btn.classList.add("waiting");
    label.textContent = "CANCEL";
    sub.textContent = `${p.stake.toFixed(2)} BDT`;
  } else {
    btn.classList.add("cashout");
    label.textContent = "CLAIM";
    sub.textContent = `${(p.stake * game.multiplier).toFixed(2)} BDT`;
  }
}

function setAmount(idx: number, val: number) {
  input(`entryInput${idx}`).value = val.toFixed(2);
  game.panels[idx].auto.baseAmount = val;
  game.panels[idx].auto.currentAmount = val;
  updatePanelUI(idx);
}

export function adjustEntry(idx: number, delta: number) {
  setAmount(idx, Math.min(MAX_BET, Math.max(MIN_BET, (parseFloat(input(`entryInput${idx}`).value) || 0) + delta)));
}

export const setEntry = setAmount;

export function claimActivePanel(idx: number, claimMulti: number, isAutoClaim = false) {
  const p = game.panels[idx];
  const reward = p.stake * claimMulti;
  game.points += reward;
  updatePointsDisplay();
  p.state = "idle";
  playTone(880, "triangle", 0.25, 0.12);
  showToast(`${isAutoClaim ? "Auto " : ""}Secured ${reward.toFixed(2)} BDT at ${claimMulti.toFixed(2)}x!`);
  recordLog(p.stake, claimMulti, true, reward);
  applyAutoStrategy(idx, true, reward - p.stake);
  updatePanelUI(idx);
}

export function handlePanelAction(idx: number) {
  initAudio();
  const p = game.panels[idx];
  const inputVal = parseFloat(input(`entryInput${idx}`).value) || 0;
  if (p.auto.enabled && p.state === "idle") { stopAutoBet(idx, "Auto Bet Stopped"); return; }
  if (p.state === "idle") {
    if (inputVal < MIN_BET) { showToast(`Minimum bet is ${MIN_BET} BDT`); return; }
    if (inputVal > MAX_BET) { showToast(`Maximum bet is ${MAX_BET} BDT`); return; }
    if (inputVal > game.points) { showToast("Not enough points!"); return; }
    p.stake = inputVal;
    p.state = "queued";
    playTone(440, "sine", 0.1);
    showToast(`Bet accepted: ${p.stake.toFixed(2)} BDT`);
    if (game.gameState === "WAITING") { game.points -= p.stake; updatePointsDisplay(); }
  } else if (p.state === "queued") {
    if (game.gameState === "WAITING") { game.points += p.stake; updatePointsDisplay(); }
    p.state = "idle";
    playTone(300, "sine", 0.1);
    showToast(`Bet cancelled: ${p.stake.toFixed(2)} BDT`);
  } else if (game.gameState === "FLYING") {
    claimActivePanel(idx, game.multiplier);
  }
  updatePanelUI(idx);
}
