import { addWagered } from "../rewardStore";
import { getMultiTier } from "./colors";
import { $ } from "./dom";
import { game } from "./state";
import { closeAnchoredModal, closeHamburgerMenu } from "./ui";

function fillPills(container: HTMLElement, values: number[]) {
  container.innerHTML = "";
  values.forEach((val) => {
    const pill = document.createElement("div");
    pill.className = `pill ${getMultiTier(val).cls}`;
    pill.textContent = `${val.toFixed(2)}x`;
    container.appendChild(pill);
  });
}

const renderRecentResults = () => fillPills($("recentResultsList"), game.history.slice(0, 27));

export function renderHistory() {
  fillPills($("historyBar"), game.history.slice(0, 6));
  if ($("recentResultsPopover").classList.contains("show")) renderRecentResults();
}

export function toggleRecentResults(e: { stopPropagation(): void }) {
  e.stopPropagation();
  closeHamburgerMenu();
  closeAnchoredModal();
  renderRecentResults();
  const isOpen = $("recentResultsPopover").classList.toggle("show");
  $("historyArrowBtn").classList.toggle("open", isOpen);
}

export function closeRecentResults() {
  $("recentResultsPopover").classList.remove("show");
  $("historyArrowBtn").classList.remove("open");
}

export function renderFullHistory() {
  fillPills($("fullHistoryGrid"), game.history);
  if (game.myLogs.length === 0) return;
  const tbody = $("myHistoryTable");
  tbody.innerHTML = "";
  game.myLogs.slice(0, 15).forEach((log) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${log.time}</td><td>${log.stake.toFixed(2)} PTS</td><td style="color:${getMultiTier(log.multi).color}; font-weight:700;">${log.multi.toFixed(2)}x</td><td class="${log.won ? "badge-green" : "badge-red"}">${log.won ? "+" + log.result.toFixed(2) : "Crashed"}</td>`;
    tbody.appendChild(tr);
  });
}

export function recordLog(stake: number, multi: number, won: boolean, result: number) {
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  game.myLogs.unshift({ time, stake, multi, won, result });
  game.roundsPlayed++;
  addWagered(stake);
  $("statRounds").textContent = String(game.roundsPlayed);
  if (won && multi > game.bestMulti) {
    game.bestMulti = multi;
    $("statBestMulti").textContent = `${multi.toFixed(2)}x`;
  }
  if (!game.rewardsClaimed.flight) {
    const btn = $<HTMLButtonElement>("flightClaimBtn");
    btn.disabled = false;
    btn.textContent = "Claim +250 PTS";
  }
}
