import { I } from "./icons";

export default function TopBar({ title, sub, right }) {
  return (
    <header style={{
      height: 60, padding: "0 24px", borderBottom: "1px solid var(--line)",
      display: "flex", alignItems: "center", gap: 16,
      background: "var(--surface)",
      flexShrink: 0,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 500, letterSpacing: ".06em" }}>{sub}</div>
        <div style={{ fontSize: 15, fontWeight: 700, marginTop: 1 }}>{title}</div>
      </div>
      {right}
      <button className="tc-btn tc-btn-ghost tc-btn-sm" style={{ width: 32, height: 32, padding: 0, justifyContent: "center" }}>{I.bell}</button>
    </header>
  );
}
