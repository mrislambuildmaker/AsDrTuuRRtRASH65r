import { getSmoothMultiTheme } from "./colors";
import { $ } from "./dom";
import { game } from "./state";

const getCanvas = () => $<HTMLCanvasElement>("gameCanvas");
const getGridCanvas = () => $<HTMLCanvasElement>("mainGridCanvas");

export function setStageSlide(idx: number) {
  game.stageSlideIndex = ((idx % 3) + 3) % 3;
  document.querySelectorAll("#stageSlider .stage-slider-btn").forEach((btn, i) => btn.classList.toggle("active", i === game.stageSlideIndex));
}

export function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  const canvas = getCanvas();
  const stageParent = canvas.parentElement;
  if (stageParent && stageParent.offsetWidth > 0) {
    const rect = stageParent.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext("2d")!;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(ratio, ratio);
  }

  const gridCanvas = getGridCanvas();
  const card = gridCanvas.parentElement;
  if (card && card.offsetWidth > 0) {
    const rect = card.getBoundingClientRect();
    gridCanvas.width = rect.width * ratio;
    gridCanvas.height = rect.height * ratio;
    const gridCtx = gridCanvas.getContext("2d")!;
    gridCtx.setTransform(1, 0, 0, 1, 0, 0);
    gridCtx.scale(ratio, ratio);
  }
}

function drawStageGrid(ctx: CanvasRenderingContext2D, w: number, h: number, nowSec: number) {
  const flying = game.gameState === "FLYING";
  const step = 28;
  // Ease speed and height toward their targets, and accumulate phase so the wave never jumps.
  const wave = game.wave;
  const dt = wave.last ? Math.min(0.05, nowSec - wave.last) : 0;
  wave.last = nowSec;
  const ease = 1 - Math.exp(-dt * 1.25);
  wave.speed += ((flying ? 3 : 0.8) - wave.speed) * ease;
  wave.ampY += ((flying ? 7.5 : 3.5) - wave.ampY) * ease;
  wave.ampX += ((flying ? 4 : 2) - wave.ampX) * ease;
  wave.phase += wave.speed * dt;
  const { phase, ampY, ampX } = wave;

  ctx.save();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.07)";
  ctx.lineWidth = 1;
  for (let baseY = step; baseY < h - step; baseY += step) {
    ctx.beginPath();
    for (let x = 0; x <= w + 7; x += 7) {
      const y = baseY + Math.sin(x * 0.022 - phase + baseY * 0.03) * ampY;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let baseX = step; baseX < w - step; baseX += step) {
    ctx.beginPath();
    for (let y = 0; y <= h + 7; y += 7) {
      const x = baseX + Math.sin(baseX * 0.022 - phase + y * 0.025) * ampX;
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Keep the existing Rays view untouched. Alternate stage effects are drawn
  // separately in drawScene so they stay clipped to the arena canvas.
  ctx.restore();
}

function drawAurora(ctx: CanvasRenderingContext2D, w: number, h: number, nowSec: number) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();

  const base = ctx.createLinearGradient(0, 0, w * 0.2, h);
  base.addColorStop(0, "rgba(35, 5, 22, 0.05)");
  base.addColorStop(0.48, "rgba(117, 12, 52, 0.19)");
  base.addColorStop(1, "rgba(8, 4, 16, 0.02)");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Slow, layered rose and violet curtains create a soft sky-Aurora motion.
  for (let band = 0; band < 4; band++) {
    const phase = nowSec * (0.22 + band * 0.035) + band * 1.7;
    const centerX = w * (0.16 + band * 0.22) + Math.sin(phase) * w * 0.09;
    const topY = h * (0.03 + band * 0.025);
    const bottomY = h * (0.52 + Math.sin(phase * 0.7) * 0.11);
    const width = w * (0.19 + (band % 2) * 0.08);
    const curtain = ctx.createLinearGradient(centerX, topY, centerX + width * 0.35, bottomY);
    curtain.addColorStop(0, "rgba(255, 23, 68, 0)");
    curtain.addColorStop(0.34, band % 2 === 0 ? "rgba(255, 48, 91, 0.12)" : "rgba(168, 85, 247, 0.10)");
    curtain.addColorStop(0.7, "rgba(255, 77, 109, 0.07)");
    curtain.addColorStop(1, "rgba(255, 23, 68, 0)");
    ctx.beginPath();
    ctx.moveTo(centerX - width * 0.5, topY);
    ctx.bezierCurveTo(
      centerX - width * 0.28 + Math.sin(phase) * 16, h * 0.2,
      centerX + width * 0.52 + Math.cos(phase * 0.8) * 20, h * 0.34,
      centerX + width * 0.42, bottomY
    );
    ctx.lineTo(centerX + width * 0.82, bottomY);
    ctx.bezierCurveTo(
      centerX + width * 0.78, h * 0.31,
      centerX - width * 0.04, h * 0.19,
      centerX - width * 0.5, topY
    );
    ctx.closePath();
    ctx.fillStyle = curtain;
    ctx.shadowColor = band % 2 === 0 ? "rgba(255, 23, 68, 0.28)" : "rgba(168, 85, 247, 0.22)";
    ctx.shadowBlur = 22;
    ctx.fill();
  }
  ctx.restore();
}

function drawGlacier(ctx: CanvasRenderingContext2D, w: number, h: number, nowSec: number) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();

  const haze = ctx.createLinearGradient(0, 0, 0, h);
  haze.addColorStop(0, "rgba(92, 180, 214, 0.12)");
  haze.addColorStop(0.55, "rgba(35, 104, 142, 0.07)");
  haze.addColorStop(1, "rgba(8, 15, 28, 0.02)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, w, h);

  // Deterministic falling ice shards: no DOM elements and no particles over the slider.
  const count = Math.max(18, Math.min(34, Math.round(w / 12)));
  for (let i = 0; i < count; i++) {
    const seed = i * 127.1 + 31.7;
    const x = ((Math.sin(seed) * 43758.5453) % 1 + 1) % 1 * w;
    const speed = 17 + ((Math.sin(seed * 0.73) + 1) * 0.5) * 27;
    const size = 2.2 + ((Math.sin(seed * 1.91) + 1) * 0.5) * 3.4;
    const drift = Math.sin(nowSec * 0.55 + seed) * 7;
    const y = ((nowSec * speed + ((Math.sin(seed * 2.17) + 1) * 0.5) * h * 1.8) % (h + 18)) - 9;
    const rotation = nowSec * (0.18 + (i % 4) * 0.06) + seed;
    const alpha = 0.28 + ((Math.sin(seed * 0.37) + 1) * 0.5) * 0.38;

    ctx.save();
    ctx.translate(x + drift, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(0, -size * 1.8);
    ctx.lineTo(size * 0.72, -size * 0.2);
    ctx.lineTo(size * 0.42, size * 1.35);
    ctx.lineTo(-size * 0.58, size * 0.72);
    ctx.lineTo(-size * 0.82, -size * 0.45);
    ctx.closePath();
    ctx.fillStyle = `rgba(176, 231, 250, ${alpha})`;
    ctx.shadowColor = "rgba(91, 205, 245, 0.42)";
    ctx.shadowBlur = 7;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(235, 250, 255, ${alpha * 0.8})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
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
  const gridCanvas = getGridCanvas();
  const gridCtx = gridCanvas.getContext("2d")!;
  const gridW = gridCanvas.width / window.devicePixelRatio;
  const gridH = gridCanvas.height / window.devicePixelRatio;
  if (gridW && gridH) {
    gridCtx.clearRect(0, 0, gridW, gridH);
    drawStageGrid(gridCtx, gridW, gridH, nowMs / 1000);
  }
  if (game.stageSlideIndex === 1) drawAurora(ctx, w, h, nowMs / 1000);
  else if (game.stageSlideIndex === 2) drawGlacier(ctx, w, h, nowMs / 1000);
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

  const grad = ctx.createLinearGradient(0, targetY, 0, h);
  grad.addColorStop(0, "rgba(105, 0, 26, 0.62)");
  grad.addColorStop(0.65, "rgba(105, 0, 26, 0.40)");
  grad.addColorStop(1, "rgba(11, 15, 23, 0)");
  curve();
  ctx.lineTo(targetX, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  curve();
  ctx.strokeStyle = "rgba(255, 23, 68, 0.28)";
  ctx.lineWidth = 9;
  ctx.stroke();

  curve();
  ctx.strokeStyle = "#ff1744";
  ctx.lineWidth = 3.6;
  ctx.shadowBlur = 14;
  ctx.shadowColor = "#ff1744";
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
