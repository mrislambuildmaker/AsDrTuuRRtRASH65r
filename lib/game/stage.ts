import { getSmoothMultiTheme } from "./colors";
import { $ } from "./dom";
import { game } from "./state";

const getCanvas = () => $<HTMLCanvasElement>("gameCanvas");

export function setStageSlide(idx: number) {
  game.stageSlideIndex = ((idx % 3) + 3) % 3;
  document.querySelectorAll("#stageSlider .stage-slider-btn").forEach((btn, i) => btn.classList.toggle("active", i === game.stageSlideIndex));
}

export function updateStageHud() {
  const chip = $("stageStatusChip");
  chip.classList.remove("live", "crashed");
  if (game.gameState === "FLYING") chip.classList.add("live");
  if (game.gameState === "CRASHED") chip.classList.add("crashed");
  $("stageStatusText").textContent = game.gameState === "FLYING" ? "IN FLIGHT" : game.gameState === "CRASHED" ? "CRASHED" : "STANDBY";
  $("stageRoundChip").textContent = `ROUND #${String(game.roundNumber).padStart(3, "0")}`;
}

export function resizeCanvas() {
  const canvas = getCanvas();
  const parent = canvas.parentElement;
  if (!parent || parent.offsetWidth === 0) return;
  const rect = parent.getBoundingClientRect();
  canvas.width = rect.width * window.devicePixelRatio;
  canvas.height = rect.height * window.devicePixelRatio;
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
}

function drawStageGrid(ctx: CanvasRenderingContext2D, w: number, h: number, nowSec: number, rgb: number[]) {
  const [r, g, b] = rgb;
  const flying = game.gameState === "FLYING";
  const step = 28;
  const waveSpeed = flying ? 1.4 : 0.55;
  const ampY = flying ? 6.5 : 4.0;
  const ampX = flying ? 3.5 : 2.0;

  ctx.save();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.0255)";
  ctx.lineWidth = 1;
  for (let baseY = 0; baseY <= h + step; baseY += step) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 14) {
      const y = baseY + Math.sin(x * 0.022 - nowSec * waveSpeed + baseY * 0.03) * ampY;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let baseX = 0; baseX <= w + step; baseX += step) {
    ctx.beginPath();
    for (let y = 0; y <= h; y += 14) {
      const x = baseX + Math.sin(baseX * 0.022 - nowSec * waveSpeed + y * 0.025) * ampX;
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  if (game.stageSlideIndex > 0) {
    const aurora = game.stageSlideIndex === 1;
    const fill = aurora
      ? ctx.createLinearGradient(0, 0, w, h)
      : ctx.createRadialGradient(w * 0.5, h * 0.6, 10, w * 0.5, h * 0.6, Math.max(w, h) * 0.7);
    fill.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${aurora ? 0.07 : 0.09})`);
    fill.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
}

export function drawScene(elapsedSec = 0, nowMs = performance.now()) {
  const canvas = getCanvas();
  const ctx = canvas.getContext("2d")!;
  const w = canvas.width / window.devicePixelRatio;
  const h = canvas.height / window.devicePixelRatio;
  if (!w || !h) return;
  ctx.clearRect(0, 0, w, h);

  const tier = getSmoothMultiTheme(game.multiplier);
  const [r, g, b] = tier.rgb;
  drawStageGrid(ctx, w, h, nowMs / 1000, tier.rgb);
  if (game.gameState !== "FLYING") return;

  const progress = Math.min(elapsedSec / 8, 1);
  const targetX = progress * (w - 50);
  const targetY = h - Math.pow(progress, 1.35) * (h - 50);
  const cpX = targetX * 0.55;
  const curve = () => {
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(cpX, h, targetX, targetY);
  };

  ctx.save();
  ctx.setLineDash([5, 7]);
  ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.24)`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(targetX, targetY);
  ctx.lineTo(targetX, h);
  ctx.moveTo(targetX, targetY);
  ctx.lineTo(0, targetY);
  ctx.stroke();
  ctx.restore();

  const grad = ctx.createLinearGradient(0, targetY, 0, h);
  grad.addColorStop(0, tier.rgba);
  grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, 0.08)`);
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  curve();
  ctx.lineTo(targetX, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  curve();
  ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.28)`;
  ctx.lineWidth = 9;
  ctx.stroke();

  curve();
  ctx.strokeStyle = tier.color;
  ctx.lineWidth = 3.6;
  ctx.shadowBlur = 14;
  ctx.shadowColor = tier.color;
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.save();
  ctx.translate(targetX, targetY);
  ctx.rotate(-Math.atan2(h - targetY, targetX - cpX) * 0.6);
  const halo = ctx.createRadialGradient(-4, 0, 2, -4, 0, 24);
  halo.addColorStop(0, "rgba(255, 255, 255, 0.55)");
  halo.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.35)`);
  halo.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(-4, 0, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(17, 0);
  ctx.lineTo(-12, -9.5);
  ctx.lineTo(-6.5, 0);
  ctx.lineTo(-12, 9.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = tier.color;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = "#ff9e00";
  ctx.beginPath();
  ctx.arc(-11, 0, 3.6 + Math.random() * 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
