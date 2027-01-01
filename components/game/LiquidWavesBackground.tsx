"use client";

import { useEffect, useRef } from "react";

export default function LiquidWavesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const card = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !card || !ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;
    let glacierTime = 0;
    let lastFrame = 0;
    let moving = false;
    let glacierActive = false;
    let animationFrame = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = card!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    const layers = [
      { yRatio: 0.58, amp: 52, freq: 0.0042, speed: 0.018, color1: "rgba(53, 99, 235, 0.38)", color2: "rgba(0, 191, 255, 0.05)", stroke: "rgba(0, 191, 255, 0.55)", width: 2 },
      { yRatio: 0.65, amp: 44, freq: 0.0055, speed: -0.022, color1: "rgba(255, 77, 166, 0.30)", color2: "rgba(53, 99, 235, 0.04)", stroke: "rgba(255, 77, 166, 0.5)", width: 1.8 },
      { yRatio: 0.72, amp: 38, freq: 0.0038, speed: 0.015, color1: "rgba(250, 204, 21, 0.24)", color2: "rgba(255, 59, 48, 0.04)", stroke: "rgba(250, 204, 21, 0.45)", width: 1.6 },
      { yRatio: 0.80, amp: 32, freq: 0.0062, speed: -0.019, color1: "rgba(57, 255, 20, 0.16)", color2: "rgba(8, 13, 24, 0.02)", stroke: "rgba(57, 255, 20, 0.4)", width: 1.4 }
    ];

    function drawBackground() {
      const bgGrad = ctx!.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, "#070B16");
      bgGrad.addColorStop(0.45, "#0F1830");
      bgGrad.addColorStop(1, "#050810");
      ctx!.fillStyle = bgGrad;
      ctx!.fillRect(0, 0, w, h);

      const glow = ctx!.createRadialGradient(w * 0.75, h * 0.18, 10, w * 0.75, h * 0.18, w * 0.65);
      glow.addColorStop(0, "rgba(255, 77, 166, 0.14)");
      glow.addColorStop(0.5, "rgba(53, 99, 235, 0.08)");
      glow.addColorStop(1, "transparent");
      ctx!.fillStyle = glow;
      ctx!.fillRect(0, 0, w, h);
    }

    function drawWave(layer: (typeof layers)[number], idx: number) {
      const baseY = h * layer.yRatio;
      const grad = ctx!.createLinearGradient(0, baseY - layer.amp, 0, h);
      grad.addColorStop(0, layer.color1);
      grad.addColorStop(1, layer.color2);

      ctx!.beginPath();
      ctx!.moveTo(0, h);
      const step = 12;
      for (let x = 0; x <= w + step; x += step) {
        const y = baseY + Math.sin(x * layer.freq + t * (layer.speed * 45) + idx * 1.4) * layer.amp + Math.cos(x * layer.freq * 0.6 - t * (layer.speed * 28)) * (layer.amp * 0.45);
        ctx!.lineTo(x, y);
      }
      ctx!.lineTo(w, h);
      ctx!.closePath();
      ctx!.fillStyle = grad;
      ctx!.fill();

      ctx!.beginPath();
      for (let x = 0; x <= w + step; x += step) {
        const y = baseY + Math.sin(x * layer.freq + t * (layer.speed * 45) + idx * 1.4) * layer.amp + Math.cos(x * layer.freq * 0.6 - t * (layer.speed * 28)) * (layer.amp * 0.45);
        if (x === 0) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      }
      ctx!.strokeStyle = layer.stroke;
      ctx!.lineWidth = layer.width;
      ctx!.shadowColor = layer.stroke;
      ctx!.shadowBlur = 14;
      ctx!.stroke();
      ctx!.shadowBlur = 0;
    }

    function drawGlacier() {
      const count = Math.max(22, Math.min(36, Math.round(w / 11)));
      for (let i = 0; i < count; i++) {
        const seed = i * 127.1 + 31.7;
        const speed = 72 + ((Math.sin(seed * 0.73) + 1) * 0.5) * 58;
        const size = 2.2 + ((Math.sin(seed * 1.91) + 1) * 0.5) * 3.8;
        const delay = (i / count) * 1.8;
        const elapsed = glacierTime - delay;
        if (elapsed < 0) continue;
        const y = ((elapsed * speed) % (h + 28)) - 14;
        const x = ((Math.sin(seed) * 43758.5453) % 1 + 1) % 1 * w;
        const drift = Math.sin(glacierTime * 0.8 + seed) * 9;
        const rotation = glacierTime * (0.28 + (i % 4) * 0.08) + seed;
        const alpha = 0.34 + ((Math.sin(seed * 0.37) + 1) * 0.5) * 0.42;

        ctx!.save();
        ctx!.translate(x + drift, y);
        ctx!.rotate(rotation);
        ctx!.beginPath();
        ctx!.moveTo(0, -size * 1.8);
        ctx!.lineTo(size * 0.72, -size * 0.2);
        ctx!.lineTo(size * 0.42, size * 1.35);
        ctx!.lineTo(-size * 0.58, size * 0.72);
        ctx!.lineTo(-size * 0.82, -size * 0.45);
        ctx!.closePath();
        ctx!.fillStyle = `rgba(176, 231, 250, ${alpha})`;
        ctx!.shadowColor = "rgba(91, 205, 245, 0.55)";
        ctx!.shadowBlur = 8;
        ctx!.fill();
        ctx!.shadowBlur = 0;
        ctx!.strokeStyle = `rgba(235, 250, 255, ${alpha * 0.9})`;
        ctx!.lineWidth = 0.8;
        ctx!.stroke();
        ctx!.restore();
      }
    }

    function drawFrame() {
      if (!w || !h) return;
      drawBackground();
      layers.forEach((layer, idx) => drawWave(layer, idx));
      if (glacierActive) drawGlacier();
    }

    function render(now: number) {
      animationFrame = 0;
      if (moving) t += 0.025;
      if (glacierActive && lastFrame) glacierTime += Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      drawFrame();
      if (moving || glacierActive) animationFrame = requestAnimationFrame(render);
      else lastFrame = 0;
    }

    function ensureAnimation() {
      if (!animationFrame) animationFrame = requestAnimationFrame(render);
    }

    function onRoundMotion(event: Event) {
      moving = Boolean((event as CustomEvent<{ active: boolean }>).detail?.active);
      if (moving) ensureAnimation();
      else if (!glacierActive) ensureAnimation();
    }

    function onStageTheme(event: Event) {
      const index = (event as CustomEvent<{ index: number }>).detail?.index;
      glacierActive = index === 2;
      if (glacierActive) {
        glacierTime = 0;
        lastFrame = 0;
        ensureAnimation();
      } else if (!moving) {
        ensureAnimation();
      }
    }

    resize();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    observer?.observe(card);
    window.addEventListener("resize", resize);
    window.addEventListener("game-round-motion", onRoundMotion);
    window.addEventListener("game-stage-theme", onStageTheme);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("game-round-motion", onRoundMotion);
      window.removeEventListener("game-stage-theme", onStageTheme);
    };
  }, []);

  return <canvas ref={canvasRef} className="wave-background-canvas" aria-hidden="true" />;
}
