export default function RanksTab() {
  return (
    <section id="tab-ranks" className="tab-view">
        <div className="card-section">
            <div className="section-title"><span>Top Players Today</span><span style={{ color: "var(--accent-orange)", fontSize: "0.86rem" }}>Live Ranks</span></div>
            <table className="data-table">
                <thead><tr><th>Rank</th><th>Player</th><th>Best Multi</th><th>Score</th></tr></thead>
                <tbody>
                    <tr><td>🥇 #1</td><td>SkyMaster_99</td><td className="badge-green">48.20x</td><td>142,500 PTS</td></tr>
                    <tr><td>🥈 #2</td><td>Rashed_Pro</td><td className="badge-green">24.85x</td><td>98,200 PTS</td></tr>
                    <tr><td>🥉 #3</td><td>AeroPilot</td><td className="badge-green">19.10x</td><td>76,450 PTS</td></tr>
                    <tr><td>#4</td><td>FalconX</td><td>14.60x</td><td>54,100 PTS</td></tr>
                    <tr><td>#5</td><td>CloudRunner</td><td>11.30x</td><td>41,800 PTS</td></tr>
                </tbody>
            </table>
        </div>
    </section>
  );
}
