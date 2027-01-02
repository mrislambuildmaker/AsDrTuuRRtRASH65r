import { loadRewards } from "../rewardStore";
import { playCrashSound, playFlyingSound, setGameTabActive, syncSoundUI } from "./audio";
import { applyAutoStrategy, queueAutoBetForRound } from "./autobet";
import { $ } from "./dom";
import { closeRecentResults, recordLog, renderHistory } from "./history";
import { claimActivePanel, updatePanelUI, updatePointsDisplay } from "./panels";
import { drawScene, resizeCanvas } from "./stage";
import { game, resetState, WAIT_DURATION } from "./state";
import { closeAnchoredModal, closeHamburgerMenu, syncMenuScale } from "./ui";

let restartTimer: ReturnType<typeof setTimeout> | undefined;

function setRoundMotion(active: boolean) {
  window.dispatchEvent(new CustomEvent("game-round-motion", { detail: { active } }));
}

function generateCrashPoint() {
  const r = Math.random();
  if (r < 0.04) return 1;
  return Math.min(10000, Math.max(1, Math.floor((0.97 / (1 - r)) * 100) / 100));
}

function startWaiting() {
  setRoundMotion(false);
  game.gameState = "WAITING";
  game.waitStartTime = performance.now();
  game.multiplier = 1;
  const multi = $("multiplierDisplay");
  multi.classList.remove("crashed");
  multi.style.color = "#ffffff";
  multi.textContent = "1.00x";
  $("statusLabel").classList.remove("flew");
  $("statusLabel").textContent = "NEXT ROUND IN";
  $("progressTrack").style.display = "block";
  game.panels.forEach((p, idx) => {
    if (p.state === "queued") {
      if (game.points >= p.stake) { game.points -= p.stake; updatePointsDisplay(); }
      else p.state = "idle";
    } else if (p.state === "idle" && p.auto.enabled) queueAutoBetForRound(idx);
    updatePanelUI(idx);
  });
}

function startFlight() {
  setRoundMotion(true);
  game.gameState = "FLYING";
  game.flightStartTime = performance.now();
  game.crashPoint = generateCrashPoint();
  $("statusLabel").textContent = "";
  $("progressTrack").style.display = "none";
  playFlyingSound();
  game.panels.forEach((p, idx) => {
    if (p.state === "queued") p.state = "active";
    updatePanelUI(idx);
  });
}

function triggerCrash() {
  setRoundMotion(false);
  game.gameState = "CRASHED";
  game.multiplier = game.crashPoint;
  $("multiplierDisplay").textContent = `${game.multiplier.toFixed(2)}x`;
  $("multiplierDisplay").classList.add("crashed");
  $("statusLabel").textContent = "FLEW AWAY!";
  $("statusLabel").classList.add("flew");
  playCrashSound();
  game.history.unshift(game.crashPoint);
  renderHistory();
  game.panels.forEach((p, idx) => {
    if (p.state === "active") {
      recordLog(p.stake, game.crashPoint, false, 0);
      p.state = "idle";
      applyAutoStrategy(idx, false, -p.stake);
    }
    updatePanelUI(idx);
  });
  game.roundNumber++;
  restartTimer = setTimeout(startWaiting, 2400);
}

function tick(now: number) {
  if (game.gameState === "WAITING") {
    const elapsed = now - game.waitStartTime;
    $("progressFill").style.width = `${Math.max(0, 1 - elapsed / WAIT_DURATION) * 100}%`;
    drawScene(0, now);
    if (elapsed >= WAIT_DURATION) startFlight();
  } else if (game.gameState === "FLYING") {
    const elapsedSec = (now - game.flightStartTime) / 1000;
    game.multiplier = Math.exp(0.145 * elapsedSec);
    if (game.multiplier >= game.crashPoint) return triggerCrash();
    $("multiplierDisplay").textContent = `${game.multiplier.toFixed(2)}x`;
    $("multiplierDisplay").style.color = "#ffffff";
    game.panels.forEach((p, idx) => {
      if (p.state !== "active") return;
      if (p.auto.enabled && game.multiplier >= p.auto.targetMulti) claimActivePanel(idx, p.auto.targetMulti, true);
      else updatePanelUI(idx);
    });
    drawScene(elapsedSec, now);
  } else drawScene(0, now);
}

export function startGame() {
  resetState();
  game.points += loadRewards().bonus;
  let frame = 0;
  const loop = (now: number) => {
    tick(now);
    frame = requestAnimationFrame(loop);
  };
  const onResize = () => { syncMenuScale(); resizeCanvas(); };
  const mainCard = $("gameCanvas");
  const cardObserver = typeof ResizeObserver !== "undefined" && mainCard.parentElement
    ? new ResizeObserver(() => resizeCanvas())
    : null;
  if (cardObserver && mainCard.parentElement) cardObserver.observe(mainCard.parentElement);
  // window, not document: React listens on the document, so stopPropagation only stops listeners above it.
  const onOutsideClick = () => { closeHamburgerMenu(); closeAnchoredModal(); closeRecentResults(); };
  window.addEventListener("resize", onResize);
  window.addEventListener("click", onOutsideClick);
  $<HTMLButtonElement>("flightClaimBtn").disabled = true;
  onResize();
  syncSoundUI();
  setGameTabActive(true);
  renderHistory();
  updatePointsDisplay();
  startWaiting();
  frame = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(restartTimer);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("click", onOutsideClick);
    cardObserver?.disconnect();
  };
}
