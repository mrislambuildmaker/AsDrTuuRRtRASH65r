"use client";

import { openAuthModal } from "@/lib/game/ui";
import { toggleSound } from "@/lib/game/audio";

export default function ProfileTab() {
  return (
    <section id="tab-profile" className="tab-view">
        <div className="card-section">
            <div className="profile-header">
                <div className="avatar">R</div>
                <div><h3 style={{ fontSize: "1.12rem" }}>Guest Player</h3><p style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>ID: #AV-202688</p></div>
            </div>
            <div className="setting-row"><button className="btn-secondary" onClick={() => openAuthModal("login")}>Login</button><button className="btn-primary-blue" onClick={() => openAuthModal("signup")}>Sign Up</button></div>
            <div className="setting-row"><span>Sound Effects</span><button className="sound-btn" id="profileSoundBtn" onClick={toggleSound}>🔊</button></div>
            <div className="setting-row"><span>Total Rounds Played</span><strong id="statRounds">0</strong></div>
            <div className="setting-row"><span>Best Multiplier Claimed</span><strong id="statBestMulti" className="badge-green">0.00x</strong></div>
        </div>
    </section>
  );
}
