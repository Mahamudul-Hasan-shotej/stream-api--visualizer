import { COLORS } from "../constants";

export default function Controls({ run, reset, running }) {
  return (
    <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
      <button
        onClick={run}
        disabled={running}
        style={{
          background: running ? "#1e293b" : `linear-gradient(135deg, ${COLORS.accent}, #6d28d9)`,
          border: "none",
          borderRadius: "8px",
          padding: "12px 32px",
          color: running ? COLORS.muted : "#fff",
          fontSize: "13px",
          fontWeight: 700,
          cursor: running ? "not-allowed" : "pointer",
          fontFamily: "inherit",
          letterSpacing: "1px",
          boxShadow: running ? "none" : `0 0 20px ${COLORS.accentGlow}`,
          transition: "all 0.2s",
        }}
      >
        {running ? "⏳ RUNNING..." : "▶  RUN PIPELINE"}
      </button>
      <button
        onClick={reset}
        style={{
          background: "transparent",
          border: `1px solid ${COLORS.border}`,
          borderRadius: "8px",
          padding: "12px 24px",
          color: COLORS.muted,
          fontSize: "13px",
          fontWeight: 600,
          cursor: "pointer",
          fontFamily: "inherit",
          letterSpacing: "1px",
          transition: "all 0.2s",
        }}
        onMouseEnter={e => e.target.style.borderColor = COLORS.muted}
        onMouseLeave={e => e.target.style.borderColor = COLORS.border}
      >
        ↺  RESET
      </button>
    </div>
  );
}