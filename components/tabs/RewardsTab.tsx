"use client";

import { claimReward } from "@/lib/game/rewards";

export default function RewardsTab() {
  return (
    <section id="tab-rewards" className="tab-view">
        <div className="card-section">
            <div className="section-title">Daily Rewards & Tasks</div>
            <div className="reward-grid">
                <div className="reward-card">
                    <h4>📅 Daily Check-in</h4>
                    <p>Claim your daily login bonus points to keep flying.</p>
                    <button className="claim-btn" id="dailyClaimBtn" onClick={() => claimReward("daily", 500)}>Claim +500 PTS</button>
                </div>
                <div className="reward-card">
                    <h4>🚀 First Flight Bonus</h4>
                    <p>Complete at least 1 round in this session to unlock.</p>
                    <button className="claim-btn" id="flightClaimBtn" onClick={() => claimReward("flight", 250)}>Play 1 Round</button>
                </div>
            </div>
        </div>
    </section>
  );
}
