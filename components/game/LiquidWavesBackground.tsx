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
    let animationFrame = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = card!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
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

    function animate() {
      t += 0.025;
      drawBackground();
      layers.forEach((layer, idx) => drawWave(layer, idx));
      animationFrame = requestAnimationFrame(animate);
    }

    resize();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    observer?.observe(card);
    window.addEventListener("resize", resize);
    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="wave-background-canvas" aria-hidden="true" />;
}
