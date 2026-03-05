import { COLORS } from "../constants";

export default function Header() {
  return (
    <div style={{ textAlign: "center", marginBottom: "28px" }}>
      <div style={{ fontSize: "11px", letterSpacing: "4px", color: COLORS.muted, marginBottom: "8px", textTransform: "uppercase" }}>Java 8</div>
      <h1 style={{ margin: 0, fontSize: "26px", fontWeight: 700, background: `linear-gradient(135deg, ${COLORS.source}, ${COLORS.accent})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        Stream API Pipeline Visualizer
      </h1>
      <div style={{ marginTop: "8px", fontSize: "12px", color: COLORS.muted }}>
        <code style={{ color: COLORS.text }}>list.stream().filter(n → n%2==0).map(n → n*3).collect()</code>
      </div>
    </div>
  );
}