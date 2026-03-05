import { COLORS, SOURCE } from "../constants";

export default function ResultBucket({ result, done }) {
  return (
    <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: "12px", padding: "20px" }}>
      <div style={{ fontSize: "10px", letterSpacing: "3px", color: COLORS.muted, marginBottom: "16px", textTransform: "uppercase" }}>Collect Bucket 🪣</div>

      <div style={{ minHeight: "120px", background: "#0a0a0f", borderRadius: "8px", padding: "14px", border: `1px solid ${done ? COLORS.green : COLORS.border}`, transition: "border-color 0.5s" }}>
        {result.length === 0 ? (
          <div style={{ color: COLORS.muted, fontSize: "12px", textAlign: "center", marginTop: "30px" }}>empty...</div>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {result.map((v, i) => (
              <div key={i} className="float" style={{
                background: `${COLORS.green}22`,
                border: `1px solid ${COLORS.green}`,
                borderRadius: "6px",
                padding: "6px 12px",
                fontSize: "16px",
                fontWeight: 700,
                color: COLORS.green,
              }}>{v}</div>
            ))}
          </div>
        )}
      </div>

      {done && (
        <div className="float" style={{ marginTop: "12px", padding: "12px", background: `${COLORS.green}11`, border: `1px solid ${COLORS.green}33`, borderRadius: "8px" }}>
          <div style={{ fontSize: "11px", color: COLORS.green, fontWeight: 600 }}>✅ Final Result</div>
          <div style={{ fontSize: "13px", color: COLORS.text, marginTop: "4px" }}>
            <code>[{result.join(", ")}]</code>
          </div>
          <div style={{ fontSize: "10px", color: COLORS.muted, marginTop: "4px" }}>
            {SOURCE.length} elements in → {result.length} elements out
          </div>
        </div>
      )}

      <div style={{ marginTop: "14px", padding: "10px", background: "#0a0a0f", borderRadius: "8px", border: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: "10px", color: COLORS.muted, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "2px" }}>Vertical Flow</div>
        <div style={{ fontSize: "10px", color: "#64748b", lineHeight: "1.8" }}>
          Each element travels the<br />
          <span style={{ color: COLORS.accent }}>full pipeline</span> before the<br />
          next element enters ↓
        </div>
      </div>
    </div>
  );
}