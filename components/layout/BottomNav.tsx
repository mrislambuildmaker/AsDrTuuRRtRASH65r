"use client";

import { openAuthModal, switchTab } from "@/lib/game/ui";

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
    <button onClick={(e) => switchTab("history", e.currentTarget)} className="nav-item">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 19V9M10 19V5M16 19v-7M22 19v-4"/>
            </svg>
        </span>
        <span>History</span>
    </button>
    <button onClick={(e) => switchTab("ranks", e.currentTarget)} className="nav-item">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H5a2 2 0 0 0 0 4h3M16 6h3a2 2 0 0 1 0 4h-3M12 13v5M8 21h8"/>
            </svg>
        </span>
        <span>Ranks</span>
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
    <button onClick={(e) => switchTab("profile", e.currentTarget)} className="nav-item">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4"/>
                <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6"/>
            </svg>
        </span>
        <span>Profile</span>
    </button>
    <button onClick={() => openAuthModal("signup")} className="nav-item">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M19 8v6M22 11h-6"/>
            </svg>
        </span>
        <span>Sign Up</span>
    </button>
    <button onClick={() => openAuthModal("login")} className="nav-item">
        <span className="icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                <path d="M10 17l5-5-5-5"/>
                <path d="M15 12H3"/>
            </svg>
        </span>
        <span>Login</span>
    </button>
</nav>
  );
}
