"use client";

import { useEffect } from "react";
import { startGame } from "@/lib/game/engine";

export default function GameRuntime() {
  useEffect(() => startGame(), []);
  return null;
}
