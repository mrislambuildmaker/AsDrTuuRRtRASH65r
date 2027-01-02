"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

const WAVES = ["0, 191, 255", "255, 77, 166", "250, 204, 21", "57, 255, 20"];
const color = (v: number) => (v < 2 ? "#00BFFF" : v < 5 ? "#39FF14" : v < 10 ? "#FACC15" : "#FFD700");
const randomCrash = () => Math.min(15, Math.max(1.1, 0.97 / (1 - Math.random())));

export default function HomeHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const multiRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [results, setResults] = useState([1.45, 3.12, 1.08, 12.4, 2.05, 1.88]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let mode: "wait" | "fly" | "gone" = "wait";
    let since = performance.now();
    let end = randomCrash();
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
      const time = now / 1000;
      let elapsed = (now - since) / 1000;

      // turning light rays from the take-off corner
      ctx.fillStyle = "rgba(148, 163, 184, 0.05)";
      for (let i = 0; i < 14; i++) {
        const a = -((i * 0.16 + time * 0.08) % 2.24) + 0.3;
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.arc(0, h, w + h, a - 0.04, a + 0.04);
        ctx.fill();
      }
      WAVES.forEach((rgb, i) => {
        ctx.beginPath();
        for (let x = 0; x <= w + 8; x += 8) {
          const y = h * (0.68 + i * 0.08) + Math.sin(x * 0.014 - time * (mode === "fly" ? 2.2 : 0.7) + i * 1.7) * h * 0.04;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${rgb}, 0.45)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.fillStyle = `rgba(${rgb}, 0.07)`;
        ctx.fill();
      });

      let value = 1;
      if (mode === "wait" && elapsed > 3) { mode = "fly"; since = now; end = randomCrash(); elapsed = 0; }
      if (mode === "fly") {
        value = Math.min(end, Math.exp(0.24 * elapsed));
        const p = Math.min(1, elapsed / 4.5);
        const px = p * (w - 56);
        const py = h - 14 - Math.pow(p, 1.5) * h * 0.5 + (p === 1 ? Math.sin(time * 3) * 6 : 0);
        const path = () => { ctx.beginPath(); ctx.moveTo(0, h); ctx.quadraticCurveTo(px * 0.6, h, px, py); };
        path();
        ctx.lineTo(px, h);
        ctx.fillStyle = "rgba(229, 5, 57, 0.3)";
        ctx.fill();
        path();
        ctx.strokeStyle = "#e50539";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.font = "40px sans-serif";
        ctx.fillText("✈", px - 10, py + 12);
        if (value >= end) { mode = "gone"; since = now; const done = end; setResults((r) => [done, ...r].slice(0, 6)); }
      } else if (mode === "gone") {
        value = end;
        if (elapsed > 2) { mode = "wait"; since = now; }
      }

      // refs can be cleared just before this loop is cancelled
      if (multiRef.current && labelRef.current) {
        multiRef.current.textContent = `${value.toFixed(2)}x`;
        multiRef.current.style.color = mode === "gone" ? "#e50539" : mode === "fly" ? color(value) : "#fff";
        labelRef.current.textContent = mode === "wait" ? "Next demo round" : mode === "fly" ? "Demo flight" : "Flew away";
      }
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <div className={styles.results} aria-label="Demo results">
        {results.map((v, i) => <span key={i} style={{ color: color(v) }}>{v.toFixed(2)}x</span>)}
      </div>
      <section className={styles.stage}>
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className={styles.readout}>
          <div ref={labelRef} className={styles.label}>Next demo round</div>
          <div ref={multiRef} className={styles.multi}>1.00x</div>
        </div>
      </section>
      <Link href="/" className={styles.playBig}>PLAY FREE DEMO</Link>
    </>
  );
}
