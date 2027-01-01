import { $, input } from "./dom";
import { closeRecentResults, renderFullHistory } from "./history";
import { resizeCanvas } from "./stage";

const modalContents: Record<string, string> = {
  Fairness: "Each round crash multiplier is generated deterministically using a seeded RNG formula with a fixed 3% house margin.<br><br><strong>Current Seed:</strong> AV-SEED-2026-X9",
  "Bet Limit": "<strong>Minimum Entry:</strong> 1 BDT<br><strong>Maximum Entry:</strong> 10,000 BDT per panel<br><strong>Max Auto/Claim Cap:</strong> 100,000 BDT / round",
  "How To Play": "1. Set your points entry in one or both panels.<br>2. Press <strong>PLAY</strong> before takeoff or use <strong>Auto Bet</strong>.<br>3. Press <strong>CLAIM</strong> (or let Auto Claim lock it) before crash.",
  Terms: "This platform operates on a points-based virtual system for entertainment. Session progress and balances may reset if local storage is cleared.",
};

export function showToast(text: string) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = text;
  $("toastContainer").appendChild(toast);
  while ($("toastContainer").children.length > 2) $("toastContainer").firstElementChild!.remove();
  setTimeout(() => toast.classList.add("hide"), 2200);
  setTimeout(() => toast.remove(), 2600);
}

export function syncMenuScale() {
  const container = document.querySelector(".app-container");
  const mainWidth = container ? container.getBoundingClientRect().width : window.innerWidth;
  const basePx = Math.max(14, Math.min(20, (mainWidth / 820) * 16));
  document.documentElement.style.setProperty("--main-ui-px", `${basePx.toFixed(2)}px`);
}

export function closeHamburgerMenu() {
  $("hamburgerDropdown").classList.remove("show");
  $("hamburgerBtn").classList.remove("open");
}

export function toggleHamburgerMenu(e: { stopPropagation(): void }) {
  e.stopPropagation();
  closeAnchoredModal();
  closeRecentResults();
  const isOpen = $("hamburgerDropdown").classList.toggle("show");
  $("hamburgerBtn").classList.toggle("open", isOpen);
}

export function openAnchoredModal(title: string, e: { stopPropagation(): void }) {
  e.stopPropagation();
  closeHamburgerMenu();
  $("anchoredModalTitle").textContent = title;
  $("anchoredModalBody").innerHTML = modalContents[title] || "";
  const btnRect = $("hamburgerBtn").getBoundingClientRect();
  const modalWidth = Math.min(390, window.innerWidth - 24);
  const leftPos = Math.max(12, Math.min(window.innerWidth - modalWidth - 12, btnRect.right - modalWidth));
  const modal = $("anchoredModal");
  modal.style.width = `${modalWidth}px`;
  modal.style.top = `${btnRect.bottom + 8}px`;
  modal.style.left = `${leftPos}px`;
  modal.style.right = "auto";
  modal.classList.add("show");
}

export function closeAnchoredModal() { $("anchoredModal").classList.remove("show"); }

let authMode: "login" | "signup" = "login";

export function openAuthModal(mode: "login" | "signup") {
  authMode = mode;
  const label = mode === "signup" ? "Sign Up" : "Login";
  $("authModalTitle").textContent = label;
  $("authSubmitBtn").textContent = label;
  $("authModal").classList.add("show");
}

export function closeAuthModal() { $("authModal").classList.remove("show"); }

export function handleAuthSubmit(e: { preventDefault(): void }) {
  e.preventDefault();
  const idVal = input("authIdentifier").value.trim();
  if (!idVal) return;
  showToast(`${authMode === "signup" ? "Sign Up" : "Login"} ready for ${idVal}`);
  input("authPassword").value = "";
  closeAuthModal();
}

export function switchTab(tabName: string, btnEl: HTMLElement) {
  closeRecentResults();
  document.querySelectorAll(".tab-view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
  $(`tab-${tabName}`).classList.add("active");
  btnEl.classList.add("active");
  if (tabName === "game") setTimeout(resizeCanvas, 20);
  else if (tabName === "history") renderFullHistory();
}
