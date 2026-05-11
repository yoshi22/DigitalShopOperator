import type { ReactNode } from "react";

type ScoreRowProps = {
  label: ReactNode;
  value: number;
  max?: number;
  tone?: "ok" | "warn" | "risk";
};

export default function ScoreRow({ label, value, max = 100, tone }: ScoreRowProps) {
  const pct = Math.round((value / max) * 100);
  const t = tone || (pct >= 70 ? "ok" : pct >= 50 ? "warn" : "risk");
  const color = t === "ok" ? "var(--p-500)" : t === "warn" ? "#C99136" : "#C8634F";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", rowGap: 6, columnGap: 12, alignItems: "center" }}>
      <span style={{ fontSize: 12.5, color: "var(--ink-2)" }}>{label}</span>
      <span className="tc-num" style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>
        {value}<span style={{ color: "var(--muted-2)", fontWeight: 500 }}>/{max}</span>
      </span>
      <div className="tc-meter" style={{ gridColumn: "1 / span 2" }}>
        <span style={{ width: `${pct}%`, background: color }}></span>
      </div>
    </div>
  );
}
