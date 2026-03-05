import { COLORS, stageColors } from "../constants";

export default function PipelineArchitecture({ activeStage, pipelineBuilt, phase }) {
  const stages = ["source", "filter", "map", "collect"];

  return (
    <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: "12px", padding: "20px", marginBottom: "20px" }}>
      <div style={{ fontSize: "10px", letterSpacing: "3px", color: COLORS.muted, marginBottom: "16px", textTransform: "uppercase" }}>Pipeline Architecture</div>

      <div style={{ display: "flex", alignItems: "center", gap: "8px", overflowX: "auto", paddingBottom: "4px" }}>
        {stages.map((stage, i) => (
          <div key={stage} style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
            <div className="stage-box" style={{
              background: activeStage === stage ? `${stageColors[stage]}22` : "#0a0a0f",
              border: `2px solid ${activeStage === stage ? stageColors[stage] : COLORS.border}`,
              borderRadius: "10px",
              padding: "12px 16px",
              minWidth: "110px",
              textAlign: "center",
              boxShadow: activeStage === stage ? `0 0 20px ${stageColors[stage]}44` : "none",
            }}>
              <div style={{ fontSize: "18px", marginBottom: "4px" }}>
                {stage === "source" ? "📦" : stage === "filter" ? "🔍" : stage === "map" ? "🔄" : "🪣"}
              </div>
              <div style={{ fontSize: "11px", fontWeight: 700, color: stageColors[stage], textTransform: "uppercase", letterSpacing: "1px" }}>{stage}</div>
              <div style={{ fontSize: "10px", color: COLORS.muted, marginTop: "4px" }}>
                {stage === "source" ? "[1..8]" : stage === "filter" ? "n%2==0" : stage === "map" ? "n×3" : "toList()"}
              </div>
              {pipelineBuilt && i > 0 && (
                <div style={{ marginTop: "6px", fontSize: "9px", color: COLORS.green, letterSpacing: "1px" }}>● WIRED</div>
              )}
              {!pipelineBuilt && i > 0 && phase === "building" && (
                <div style={{ marginTop: "6px", fontSize: "9px", color: COLORS.muted, letterSpacing: "1px" }}>○ LAZY</div>
              )}
            </div>
            {i < 3 && (
              <div style={{ color: pipelineBuilt ? stageColors[stages[i]] : COLORS.border, fontSize: "20px", transition: "color 0.5s" }}>→</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}