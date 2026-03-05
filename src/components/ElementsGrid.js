import { COLORS } from "../constants";

export default function ElementsGrid({ elements, currentEl, stateColor }) {
  const legend = [
    { color: COLORS.source, label: "entering" },
    { color: COLORS.yellow, label: "filter pass" },
    { color: COLORS.red, label: "rejected" },
    { color: COLORS.accent, label: "mapped" },
    { color: COLORS.green, label: "collected" },
  ];

  return (
    <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: "12px", padding: "20px" }}>
      <div style={{ fontSize: "10px", letterSpacing: "3px", color: COLORS.muted, marginBottom: "16px", textTransform: "uppercase" }}>Element States</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
        {elements.map((el, i) => (
          <div key={i} className="el-chip" style={{
            background: `${stateColor(el)}22`,
            border: `2px solid ${stateColor(el)}`,
            borderRadius: "8px",
            padding: "10px 6px",
            textAlign: "center",
            opacity: el.state === "dropped" ? 0.3 : 1,
            boxShadow: currentEl === i ? `0 0 16px ${stateColor(el)}88` : "none",
            transform: currentEl === i ? "scale(1.05)" : "scale(1)",
          }}>
            <div style={{ fontSize: "18px", fontWeight: 700, color: stateColor(el) }}>
              {el.state === "mapped" ? el.mappedValue : el.value}
            </div>
            <div style={{ fontSize: "9px", color: COLORS.muted, marginTop: "3px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              {el.state === "idle" ? "waiting" :
               el.state === "active" ? "entering" :
               el.state === "pass" ? "✓ filter" :
               el.state === "reject" ? "✗ reject" :
               el.state === "dropped" ? "dropped" :
               el.state === "mapped" ? `→${el.mappedValue}` :
               el.state === "collected" ? "✓ done" : el.state}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "16px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {legend.map(({ color, label }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: color }} />
            <span style={{ fontSize: "10px", color: COLORS.muted }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}