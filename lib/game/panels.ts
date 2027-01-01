import { initAudio, playTone } from "./audio";
import { applyAutoStrategy, stopAutoBet } from "./autobet";
import { $, input } from "./dom";
import { recordLog } from "./history";
import { game } from "./state";
import { showToast } from "./ui";

export function updatePointsDisplay() { $("totalPoints").textContent = game.points.toFixed(2); }

export function updatePanelUI(idx: number) {
  const p = game.panels[idx];
  const btn = $(`actionBtn${idx}`);
  const label = btn.firstElementChild as HTMLElement;
  const sub = $(`btnSub${idx}`);
  const badge = $(`autoBadge${idx}`);
  const inputVal = parseFloat(input(`entryInput${idx}`).value) || 10;

  badge.classList.toggle("active", p.auto.enabled);
  if (p.auto.enabled) {
    const rem = p.auto.remainingRounds > 0 ? `${p.auto.remainingRounds} left` : "∞";
    badge.textContent = `AUTO • ${p.auto.targetMulti.toFixed(2)}x • ${rem}`;
  }

  btn.className = "action-btn";
  if (p.state === "idle") {
    if (p.auto.enabled) {
      btn.classList.add("auto-running");
      label.textContent = "STOP AUTO";
      sub.textContent = `${p.auto.currentAmount.toFixed(0)} PTS`;
    } else {
      label.textContent = "PLAY";
      sub.textContent = `${inputVal} PTS`;
    }
  } else if (p.state === "queued") {
    btn.classList.add("waiting");
    label.textContent = "CANCEL";
    sub.textContent = `${p.stake.toFixed(0)} PTS`;
  } else {
    btn.classList.add("cashout");
    label.textContent = "CLAIM";
    sub.textContent = `${(p.stake * game.multiplier).toFixed(2)} PTS`;
  }
}

function setAmount(idx: number, val: number) {
  input(`entryInput${idx}`).value = String(val);
  game.panels[idx].auto.baseAmount = val;
  game.panels[idx].auto.currentAmount = val;
  updatePanelUI(idx);
}

export function adjustEntry(idx: number, delta: number) {
  setAmount(idx, Math.max(10, (parseInt(input(`entryInput${idx}`).value) || 10) + delta));
}

export const setEntry = setAmount;

export function claimActivePanel(idx: number, claimMulti: number, isAutoClaim = false) {
  const p = game.panels[idx];
  const reward = p.stake * claimMulti;
  game.points += reward;
  updatePointsDisplay();
  p.state = "idle";
  playTone(880, "triangle", 0.25, 0.12);
  showToast(`${isAutoClaim ? "Auto " : ""}Secured ${reward.toFixed(2)} PTS at ${claimMulti.toFixed(2)}x!`);
  recordLog(p.stake, claimMulti, true, reward);
  applyAutoStrategy(idx, true, reward - p.stake);
  updatePanelUI(idx);
}

export function handlePanelAction(idx: number) {
  initAudio();
  const p = game.panels[idx];
  const inputVal = parseFloat(input(`entryInput${idx}`).value) || 10;
  if (p.auto.enabled && p.state === "idle") { stopAutoBet(idx, "Auto Bet Stopped"); return; }
  if (p.state === "idle") {
    if (inputVal > game.points) { showToast("Not enough points!"); return; }
    p.stake = inputVal;
    p.state = "queued";
    playTone(440, "sine", 0.1);
    if (game.gameState === "WAITING") { game.points -= p.stake; updatePointsDisplay(); }
  } else if (p.state === "queued") {
    if (game.gameState === "WAITING") { game.points += p.stake; updatePointsDisplay(); }
    p.state = "idle";
    playTone(300, "sine", 0.1);
  } else if (game.gameState === "FLYING") {
    claimActivePanel(idx, game.multiplier);
  }
  updatePanelUI(idx);
}
