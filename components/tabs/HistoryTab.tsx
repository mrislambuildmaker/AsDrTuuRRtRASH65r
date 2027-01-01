export default function HistoryTab() {
  return (
    <section id="tab-history" className="tab-view">
        <div className="card-section">
            <div className="section-title"><span>My Recent Activity</span><span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Live Session</span></div>
            <table className="data-table">
                <thead><tr><th>Time</th><th>Entry</th><th>Multiplier</th><th>Result</th></tr></thead>
                <tbody id="myHistoryTable"><tr><td colSpan={4} style={{ color: "var(--text-muted)", textAlign: "center" }}>No rounds played yet.</td></tr></tbody>
            </table>
        </div>
        <div className="card-section">
            <div className="section-title">Global Round Crashes</div>
            <div id="fullHistoryGrid" style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}></div>
        </div>
    </section>
  );
}
