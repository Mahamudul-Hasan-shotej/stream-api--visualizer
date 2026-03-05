import { COLORS } from "../constants";

export default function ConsoleLog({ logs, running, logColor, logRef }) {
  return (
    <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: "12px", padding: "20px", marginBottom: "20px" }}>
      <div style={{ fontSize: "10px", letterSpacing: "3px", color: COLORS.muted, marginBottom: "12px", textTransform: "uppercase" }}>Console / Execution Log</div>
      <div ref={logRef} style={{ background: "#050508", borderRadius: "8px", padding: "14px", height: "180px", overflowY: "auto", border: `1px solid ${COLORS.border}` }}>
        {logs.length === 0 && (
          <div style={{ color: COLORS.muted, fontSize: "12px" }}>Press RUN to start the pipeline...</div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="float" style={{ fontSize: "11px", color: logColor(log.type), marginBottom: "4px", lineHeight: "1.6" }}>
            {log.type === "divider"
              ? <hr style={{ border: "none", borderTop: `1px solid ${COLORS.border}`, margin: "4px 0" }} />
              : `> ${log.msg}`}
          </div>
        ))}
        {running && (
          <div className="pulse" style={{ color: COLORS.accent, fontSize: "11px" }}>▋</div>
        )}
      </div>
    </div>
  );
}