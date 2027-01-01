import { playTone, syncSoundUI } from "./audio";
import { applyAutoStrategy, queueAutoBetForRound } from "./autobet";
import { getSmoothMultiTheme } from "./colors";
import { $ } from "./dom";
import { closeRecentResults, recordLog, renderHistory } from "./history";
import { claimActivePanel, updatePanelUI, updatePointsDisplay } from "./panels";
import { drawScene, resizeCanvas, updateStageHud } from "./stage";
import { game, resetState, WAIT_DURATION } from "./state";
import { closeAnchoredModal, closeHamburgerMenu, syncMenuScale } from "./ui";

let restartTimer: ReturnType<typeof setTimeout> | undefined;

function generateCrashPoint() {
  const r = Math.random();
  if (r < 0.04) return 1;
  return Math.min(10000, Math.max(1, Math.floor((0.97 / (1 - r)) * 100) / 100));
}

function startWaiting() {
  game.gameState = "WAITING";
  updateStageHud();
  $("gameStage").style.borderColor = "rgba(148, 163, 184, 0.22)";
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
  game.gameState = "FLYING";
  updateStageHud();
  game.flightStartTime = performance.now();
  game.crashPoint = generateCrashPoint();
  $("statusLabel").textContent = "";
  $("progressTrack").style.display = "none";
  playTone(220, "sawtooth", 0.25, 0.05);
  game.panels.forEach((p, idx) => {
    if (p.state === "queued") p.state = "active";
    updatePanelUI(idx);
  });
}

function triggerCrash() {
  game.gameState = "CRASHED";
  updateStageHud();
  $("gameStage").style.borderColor = "rgba(229, 5, 57, 0.45)";
  game.multiplier = game.crashPoint;
  $("multiplierDisplay").textContent = `${game.multiplier.toFixed(2)}x`;
  $("multiplierDisplay").classList.add("crashed");
  $("statusLabel").textContent = "FLEW AWAY!";
  $("statusLabel").classList.add("flew");
  playTone(110, "sawtooth", 0.45, 0.12);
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
    const theme = getSmoothMultiTheme(game.multiplier);
    $("multiplierDisplay").textContent = `${game.multiplier.toFixed(2)}x`;
    $("multiplierDisplay").style.color = theme.color;
    $("gameStage").style.borderColor = `rgba(${theme.rgb.join(", ")}, 0.36)`;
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
  let frame = 0;
  const loop = (now: number) => {
    tick(now);
    frame = requestAnimationFrame(loop);
  };
  const onResize = () => { syncMenuScale(); resizeCanvas(); };
  // window, not document: React listens on the document, so stopPropagation only stops listeners above it.
  const onOutsideClick = () => { closeHamburgerMenu(); closeAnchoredModal(); closeRecentResults(); };
  window.addEventListener("resize", onResize);
  window.addEventListener("click", onOutsideClick);
  $<HTMLButtonElement>("flightClaimBtn").disabled = true;
  onResize();
  syncSoundUI();
  renderHistory();
  updatePointsDisplay();
  startWaiting();
  frame = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(restartTimer);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("click", onOutsideClick);
  };
}
