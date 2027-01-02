"use client";

import { useEffect } from "react";
import { startGame } from "@/lib/game/engine";
import { openAuthModal } from "@/lib/game/ui";

export default function GameRuntime() {
  useEffect(() => {
    const stop = startGame();
    // The profile page links here with /?open=login
    if (new URLSearchParams(window.location.search).get("open") === "login") openAuthModal("login");
    return stop;
  }, []);
  return null;
}
