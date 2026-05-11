import type { ReactNode } from "react";

type KpiCardProps = {
  label: ReactNode;
  value: ReactNode;
  unit?: ReactNode;
  delta?: ReactNode;
  deltaTone?: "ok" | "risk" | "mute" | string;
  hint?: ReactNode;
  sub?: ReactNode;
};

export default function KpiCard({ label, value, unit, delta, deltaTone = "ok", hint, sub }: KpiCardProps) {
  return (
    <div className="tc-card" style={{ padding: 16 }}>
      <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 6 }}>
        <span className="tc-num" style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.02em" }}>{value}</span>
        {unit && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{unit}</span>}
        {delta && (
          <span style={{ marginLeft: "auto",
            fontSize: 11.5, fontWeight: 700,
            color: deltaTone === "ok" ? "var(--p-600)" : deltaTone === "risk" ? "var(--risk)" : "var(--muted)",
            display: "inline-flex", alignItems: "center", gap: 2,
          }}>
            {deltaTone === "ok" ? "▲" : deltaTone === "risk" ? "▼" : "—"} {delta}
          </span>
        )}
      </div>
      {sub && <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 4 }}>{sub}</div>}
      {hint}
    </div>
  );
}
