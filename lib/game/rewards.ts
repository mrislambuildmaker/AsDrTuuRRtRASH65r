import { playTone } from "./audio";
import { $ } from "./dom";
import { updatePointsDisplay } from "./panels";
import { game } from "./state";
import { showToast } from "./ui";

export function claimReward(type: "daily" | "flight", amount: number) {
  if (game.rewardsClaimed[type]) return;
  game.rewardsClaimed[type] = true;
  game.points += amount;
  updatePointsDisplay();
  playTone(760, "triangle", 0.25);
  showToast(`+${amount} PTS Claimed!`);
  const btn = $<HTMLButtonElement>(type === "daily" ? "dailyClaimBtn" : "flightClaimBtn");
  btn.disabled = true;
  btn.textContent = "Claimed ✓";
}
