"use client";

import { useEffect } from "react";
import { startGame } from "@/lib/game/engine";

export default function GameRuntime() {
  useEffect(() => {
    const stop = startGame();
    // Opened from the home page footer, e.g. /?open=history
    const open = new URLSearchParams(window.location.search).get("open");
    if (open) {
      Array.from(document.querySelectorAll<HTMLButtonElement>(".bottom-nav .nav-item"))
        .find((item) => item.textContent?.trim().toLowerCase().replace(/\s/g, "") === open)
        ?.click();
    }
    return stop;
  }, []);
  return null;
}
