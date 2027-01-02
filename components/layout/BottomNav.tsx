"use client";

import { switchTab } from "@/lib/game/ui";

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
    <button onClick={(e) => switchTab("game", e.currentTarget)} className="nav-item active">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
            </svg>
        </span>
        <span>Game</span>
    </button>
    <button onClick={(e) => switchTab("rewards", e.currentTarget)} className="nav-item">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="8" width="18" height="4" rx="1"/>
                <path d="M12 8v13M5 12v9h14v-9M12 8c-1.5-2.5-4.5-3-5.5-1.5S8.5 8 12 8zm0 0c1.5-2.5 4.5-3 5.5-1.5S15.5 8 12 8z"/>
            </svg>
        </span>
        <span>Rewards</span>
    </button>
    <button type="button" className="nav-item" aria-label="Wallets">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="6" width="18" height="15" rx="2"/>
                <path d="M3 9h18M16 14h.01M7 6V4h11"/>
            </svg>
        </span>
        <span>Wallets</span>
    </button>
    <button onClick={(e) => switchTab("profile", e.currentTarget)} className="nav-item">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4"/>
                <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6"/>
            </svg>
        </span>
        <span>Profile</span>
    </button>
</nav>
  );
}
