export const SOURCE = [1, 2, 3, 4, 5, 6, 7, 8];

export const filterFn = (n) => n % 2 === 0;
export const mapFn = (n) => n * 3;

export function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

export const COLORS = {
  bg: "#0a0a0f",
  panel: "#12121a",
  border: "#1e1e2e",
  accent: "#7c3aed",
  accentGlow: "#7c3aed44",
  green: "#10b981",
  red: "#ef4444",
  yellow: "#f59e0b",
  blue: "#3b82f6",
  text: "#e2e8f0",
  muted: "#64748b",
  source: "#06b6d4",
};

export const stageColors = {
  source: COLORS.source,
  filter: COLORS.yellow,
  map: COLORS.accent,
  collect: COLORS.green,
};