"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./home.module.css";

const WAVES = [
  { color: "0, 191, 255", base: 0.6, speed: 0.9 },
  { color: "255, 77, 166", base: 0.68, speed: 0.7 },
  { color: "250, 204, 21", base: 0.76, speed: 0.55 },
  { color: "57, 255, 20", base: 0.85, speed: 0.4 },
];

export default function HomeHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const multiRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = (now: number) => {
      const ratio = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const time = still ? 0 : now / 1000;

      WAVES.forEach(({ color, base, speed }, i) => {
        ctx.beginPath();
        for (let x = 0; x <= w + 8; x += 8) {
          const y = h * base + Math.sin(x * 0.012 - time * speed + i * 1.7) * 24;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${color}, 0.55)`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fillStyle = `rgba(${color}, 0.1)`;
        ctx.fill();
      });

      const progress = still ? 0.6 : (time % 6) / 6;
      const px = 16 + progress * (w - 76);
      const py = h - 30 - Math.pow(progress, 1.5) * h * 0.42;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.quadraticCurveTo(px * 0.6, h, px, py);
      ctx.strokeStyle = "#e50539";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = "36px sans-serif";
      ctx.fillText("✈", px - 8, py + 10);
      if (multiRef.current) multiRef.current.textContent = `${(1 + progress * progress * 4).toFixed(2)}x`;

      if (!still) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className={styles.hero} id="top">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className={styles.heroText}>
        <h1>Cash out before it flies away</h1>
        <div ref={multiRef} className={styles.multi}>1.00x</div>
        <p>Demo animation</p>
      </div>
      <Link href="/" className={styles.playBig}>Play free demo</Link>
    </section>
  );
}
