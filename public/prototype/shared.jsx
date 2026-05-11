// shared.jsx — common UI primitives for 店舗デジタル店長AI
const { useState, useEffect, useMemo, useRef } = React;

/* ---------- Icons (minimal stroked) ---------- */
const Icon = ({ d, size = 16, fill = "none", stroke = "currentColor", sw = 1.6, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);
const I = {
  home: <Icon d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" />,
  store: <Icon d={["M3 9l1.5-4h15L21 9", "M3 9v11h18V9", "M3 9h18", "M9 20v-6h6v6"]} />,
  chat: <Icon d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z" />,
  cal:  <Icon d={["M3 7h18v13H3z","M3 11h18","M8 3v4","M16 3v4"]} />,
  check:<Icon d={["M4 12l5 5 11-11"]} />,
  doc:  <Icon d={["M6 3h9l5 5v13H6z","M14 3v6h6"]} />,
  chart:<Icon d={["M3 21h18","M6 17v-5","M11 17V8","M16 17v-9","M21 17V5"]} />,
  layers:<Icon d={["M12 3l9 5-9 5-9-5 9-5z","M3 13l9 5 9-5","M3 18l9 5 9-5"]} />,
  cog:  <Icon d={["M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z","M19.4 14a7.97 7.97 0 0 0 0-4l2-1.5-2-3.4-2.4.8a8 8 0 0 0-3.4-2L13 1.5h-4L8.4 4a8 8 0 0 0-3.4 2L2.6 5.1.6 8.5l2 1.5a7.97 7.97 0 0 0 0 4l-2 1.5 2 3.4 2.4-.8a8 8 0 0 0 3.4 2l.6 2.4h4l.6-2.4a8 8 0 0 0 3.4-2l2.4.8 2-3.4z"]} sw={1.3} />,
  search:<Icon d={["M21 21l-4.3-4.3","M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z"]} />,
  bell: <Icon d={["M18 16V11a6 6 0 0 0-12 0v5l-2 2h16z","M10 21a2 2 0 0 0 4 0"]} />,
  arrowR:<Icon d="M5 12h14M13 5l7 7-7 7" />,
  arrowUp:<Icon d="M12 19V5M5 12l7-7 7 7" />,
  arrowDn:<Icon d="M12 5v14M5 12l7 7 7-7" />,
  star: <Icon d="M12 3l2.9 5.9 6.6.9-4.8 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.5 9.8l6.6-.9z" fill="currentColor" stroke="none" />,
  warn: <Icon d={["M12 3L2 21h20z","M12 10v4","M12 18v.5"]} />,
  edit: <Icon d={["M4 20l4-1 11-11-3-3L5 16z","M14 6l3 3"]} />,
  ext:  <Icon d={["M14 4h6v6","M20 4l-9 9","M5 7v12h12V13"]} />,
  google:<Icon d={["M21 12.2c0-.7 0-1.4-.2-2H12v3.8h5c-.2 1.2-.9 2.2-1.9 2.9v2.4h3.1c1.8-1.7 2.8-4.1 2.8-7.1z","M12 21c2.6 0 4.7-.9 6.3-2.3l-3.1-2.4c-.9.6-2 .9-3.2.9-2.5 0-4.5-1.6-5.3-3.9H3.6v2.4A9 9 0 0 0 12 21z","M6.7 13.3a5.4 5.4 0 0 1 0-3.4V7.5H3.6a9 9 0 0 0 0 8.1z","M12 6.6c1.4 0 2.7.5 3.6 1.4l2.7-2.7A9 9 0 0 0 12 3a9 9 0 0 0-8.4 4.5l3.1 2.4C7.5 8.2 9.5 6.6 12 6.6z"]} fill="currentColor" stroke="none" sw={0} />,
  insta:<Icon d={["M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z","M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z","M17.5 6.5h.01"]} />,
  line: <Icon d={["M21 11c0-4.4-4-8-9-8s-9 3.6-9 8c0 4 3.3 7.3 7.7 7.9.3.1.7.2.8.5l-.1 1.5c0 .4.3.6.7.4 0 0 5.5-3.2 7.5-5.5C20.3 14.4 21 12.8 21 11z","M8 10v3h2","M10 10h2","M11 10v3","M14 10v3h2","M14 11h1.5"]} sw={1.3} />,
  globe:<Icon d={["M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"]} />,
  pin:  <Icon d={["M12 21s7-7.5 7-12a7 7 0 0 0-14 0c0 4.5 7 12 7 12z","M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"]} />,
  phone:<Icon d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  filter:<Icon d="M3 5h18l-7 9v5l-4 2v-7z" />,
  plus: <Icon d="M12 5v14M5 12h14" />,
  more: <Icon d={["M5 12h.01","M12 12h.01","M19 12h.01"]} sw={2.5} />,
  user: <Icon d={["M4 21a8 8 0 0 1 16 0","M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"]} />,
  scissors:<Icon d={["M6 6a3 3 0 1 0 6 0 3 3 0 0 0-6 0z","M6 18a3 3 0 1 0 6 0 3 3 0 0 0-6 0z","M9 9l11 11","M20 4l-9 9"]} />,
  sparkle:<Icon d={["M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z","M19 17l.6 1.8L21 19l-1.4.6L19 21l-.6-1.4L17 19l1.4-.6z"]} />,
  download:<Icon d={["M12 4v12","M6 11l6 6 6-6","M4 20h16"]} />,
  bot:     <Icon d={["M9.5 13h.01","M14.5 13h.01","M9.5 17a4.5 4.5 0 0 0 5 0","M12 3a3 3 0 0 1 3 3v1h2a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2V6a3 3 0 0 1 3-3z"]} />,
  msg:     <Icon d={["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"]} />,
  help:    <Icon d={["M12 3a9 9 0 1 0 0 18A9 9 0 0 0 12 3z","M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3","M12 17h.01"]} />,
  history: <Icon d={["M12 8v4l3 3","M3.1 9A9 9 0 1 0 4.4 5.2"]} />,
  onboard: <Icon d={["M9 11l3 3 8-8","M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"]} />,
};

/* ---------- Sidebar ---------- */
const navItems = [
  { id: "dash",   label: "Dashboard",       jp: "ダッシュボード",  icon: I.home },
  { id: "stores", label: "Stores",          jp: "店舗",            icon: I.store },
  { id: "rev",    label: "Reviews",         jp: "口コミ",          icon: I.chat },
  { id: "cal",    label: "Content Calendar",jp: "投稿カレンダー",  icon: I.cal },
  { id: "appr",   label: "Approvals",       jp: "承認",            icon: I.check },
  { id: "rep",    label: "Reports",         jp: "レポート",        icon: I.doc },
  { id: "ai",     label: "AI Assistant",    jp: "AI店長",          icon: I.bot },
  { id: "comp",   label: "Competitors",     jp: "競合分析",        icon: I.chart },
  { id: "tpl",    label: "Templates",       jp: "テンプレート",    icon: I.layers },
  { id: "msg",    label: "Messages",        jp: "メッセージ",      icon: I.msg },
  { id: "set",    label: "Settings",        jp: "設定",            icon: I.cog },
  { id: "help",   label: "Help Center",     jp: "ヘルプ",          icon: I.help },
  { id: "audit",  label: "Audit Log",       jp: "監査ログ",        icon: I.history },
];

const Sidebar = ({ active = "dash", onSelect = () => {}, w = 224 }) => (
  <aside style={{
    width: w, flex: `0 0 ${w}px`, height: "100%",
    background: "var(--surface-2)",
    borderRight: "1px solid var(--line)",
    display: "flex", flexDirection: "column",
  }}>
    <div style={{ padding: "18px 18px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div className="tc-logo" style={{ fontSize: 14 }}>
        <span className="tc-logo-mark"></span>
        <span>デジタル店長</span>
      </div>
    </div>
    <div style={{ padding: "8px 12px" }}>
      <div role="button" tabIndex={0}
        onClick={() => window.__openCmdk?.()}
        onKeyDown={e => e.key === "Enter" && window.__openCmdk?.()}
        style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "var(--surface)", border: "1px solid var(--line)",
          borderRadius: 8, padding: "7px 10px",
          color: "var(--muted)", fontSize: 12, cursor: "pointer",
          userSelect: "none",
        }}>
        {I.search}<span>店舗・口コミ検索</span>
        <span style={{ marginLeft: "auto", fontSize: 10, padding: "1px 5px", border: "1px solid var(--line-2)", borderRadius: 4 }}>⌘K</span>
      </div>
    </div>
    <nav style={{ flex: 1, padding: "6px 8px", overflow: "auto" }} className="tc-scroll">
      <div className="tc-side-section">運用</div>
      {navItems.slice(0, 7).map(n => (
        <SideItem key={n.id} item={n} active={n.id === active} onClick={() => onSelect(n.id)} />
      ))}
      <div className="tc-side-section">分析</div>
      {navItems.slice(7, 10).map(n => (
        <SideItem key={n.id} item={n} active={n.id === active} onClick={() => onSelect(n.id)} />
      ))}
      <div className="tc-side-section">設定</div>
      {navItems.slice(10).map(n => (
        <SideItem key={n.id} item={n} active={n.id === active} onClick={() => onSelect(n.id)} />
      ))}
    </nav>
    <div style={{
      padding: 12, borderTop: "1px solid var(--line)",
      display: "flex", alignItems: "center", gap: 10,
    }}>
      <div className="tc-avatar">YS</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 600 }}>佐藤 由香</div>
        <div style={{ fontSize: 11, color: "var(--muted)" }}>運用担当 / Lumo他8店舗</div>
      </div>
    </div>
  </aside>
);

const SideItem = ({ item, active, onClick }) => (
  <button onClick={onClick} style={{
    display: "flex", alignItems: "center", gap: 10,
    width: "100%", padding: "8px 10px",
    border: "none", background: active ? "var(--p-50)" : "transparent",
    color: active ? "var(--p-700)" : "var(--ink-2)",
    borderRadius: 8, cursor: "pointer",
    fontSize: 13, fontWeight: active ? 600 : 500,
    textAlign: "left",
    transition: "background .12s",
  }}>
    <span style={{ width: 16, height: 16, display: "grid", placeItems: "center", color: active ? "var(--p-600)" : "var(--muted)" }}>{item.icon}</span>
    <span>{item.jp}</span>
    {item.id === "appr" && (
      <span style={{ marginLeft: "auto", fontSize: 10.5, fontWeight: 700,
        background: "var(--p-500)", color: "#fff", borderRadius: 999,
        padding: "1px 7px"
      }}>7</span>
    )}
  </button>
);

/* ---------- TopBar inside dashboard frames ---------- */
const TopBar = ({ title, sub, right }) => {
  const [unread, setUnread] = useState(3);
  useEffect(() => {
    const handler = (e) => setUnread(e.detail ?? 0);
    window.addEventListener("dso:unread-change", handler);
    return () => window.removeEventListener("dso:unread-change", handler);
  }, []);
  return (
    <header style={{
      height: 60, padding: "0 24px", borderBottom: "1px solid var(--line)",
      display: "flex", alignItems: "center", gap: 16,
      background: "var(--surface)",
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 500, letterSpacing: ".06em" }}>{sub}</div>
        <div style={{ fontSize: 15, fontWeight: 700, marginTop: 1 }}>{title}</div>
      </div>
      {right}
      <button className="tc-btn tc-btn-ghost tc-btn-sm"
        onClick={() => window.__toggleNotifs?.()}
        style={{ width: 32, height: 32, padding: 0, justifyContent: "center", position: "relative" }}>
        {I.bell}
        {unread > 0 && (
          <span style={{
            position: "absolute", top: 4, right: 4,
            width: 8, height: 8, borderRadius: 4,
            background: "var(--risk)", border: "1.5px solid var(--surface)",
          }} />
        )}
      </button>
    </header>
  );
};

/* ---------- KPI / Score components ---------- */
const KpiCard = ({ label, value, unit, delta, deltaTone = "ok", hint, sub }) => (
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

const ScoreRow = ({ label, value, max = 100, tone }) => {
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
};

const Ring = ({ value = 72, size = 84 }) => (
  <div className="tc-ring" style={{ "--val": value, "--size": `${size}px` }}>
    <span>{value}</span>
  </div>
);

/* ---------- Channel chip ---------- */
const channelMap = {
  google: { label: "Google投稿", icon: I.google, color: "#3A6EBF", bg: "#EBF1FA" },
  insta:  { label: "Instagram", icon: I.insta,  color: "#A53A78", bg: "#F8ECF2" },
  line:   { label: "LINE",      icon: I.line,   color: "#06A12C", bg: "#E8F6EC" },
  web:    { label: "Webサイト",  icon: I.globe,  color: "#3A5A78", bg: "#ECF1F6" },
  lp:     { label: "キャンペーンLP", icon: I.sparkle, color: "#7A4FA3", bg: "#F0EAF5" },
};
const ChannelChip = ({ id, size = "md" }) => {
  const c = channelMap[id]; if (!c) return null;
  const sm = size === "sm";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: sm ? "2px 8px 2px 6px" : "4px 10px 4px 8px",
      background: c.bg, color: c.color,
      borderRadius: 999, fontSize: sm ? 10.5 : 11.5, fontWeight: 700,
    }}>
      <span style={{ width: sm ? 11 : 13, height: sm ? 11 : 13, display: "grid", placeItems: "center" }}>{React.cloneElement(c.icon, { size: sm ? 11 : 13 })}</span>
      {c.label}
    </span>
  );
};

/* ---------- Status badge factory ---------- */
const StatusBadge = ({ status }) => {
  const map = {
    "公開済み":     ["ok",   "公開済み"],
    "顧客承認待ち":  ["warn", "オーナー確認待ち"],
    "人間確認済み":  ["info", "人間確認済み"],
    "AI生成済み":    ["mute", "AI生成済み"],
    "下書き":       ["mute", "下書き"],
    "要確認":       ["risk", "要確認"],
  };
  const [tone, label] = map[status] || ["mute", status];
  return <span className={`tc-badge tc-badge-${tone}`}>{label}</span>;
};

/* ---------- Stars ---------- */
const Stars = ({ value = 5, size = 12, color = "#D9A23B" }) => (
  <span style={{ display: "inline-flex", gap: 1, color }}>
    {[1,2,3,4,5].map(i =>
      <span key={i} style={{ opacity: i <= value ? 1 : .25, display: "inline-flex" }}>
        {React.cloneElement(I.star, { size })}
      </span>)}
  </span>
);

/* ---------- Trend sparkline (inline svg) ---------- */
const Spark = ({ data = [3,4,3,5,6,5,7,8,7,9,10,12], w = 80, h = 24, color = "var(--p-500)" }) => {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (w - 2) + 1;
    const y = h - 1 - ((v - min) / Math.max(1, max - min)) * (h - 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const area = `M1,${h-1} L${pts.split(" ").join(" L ")} L${w-1},${h-1} Z`;
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <path d={area} fill={color} opacity=".12" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

/* ---------- Image placeholder ---------- */
const ImgPh = ({ label, w = "100%", h = 120, ratio }) => (
  <div className="tc-img-ph" style={{ width: w, height: ratio ? undefined : h, aspectRatio: ratio }}>
    {label || "image"}
  </div>
);

/* ---------- localStorage state hook ---------- */
const useLocalState = (key, initial) => {
  const [val, setVal] = useState(() => {
    try { const s = localStorage.getItem(key); return s !== null ? JSON.parse(s) : initial; } catch { return initial; }
  });
  const set = (v) => {
    const next = typeof v === "function" ? v(val) : v;
    setVal(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  };
  return [val, set];
};

/* ---------- CSV export utility ---------- */
const exportCSV = (filename, rows) => {
  const csv = rows.map(r =>
    r.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename + ".csv"; a.click();
  URL.revokeObjectURL(url);
};

const printToPDF = () => window.print();

/* expose */
Object.assign(window, {
  I, Icon, Sidebar, TopBar, KpiCard, ScoreRow, Ring, ChannelChip, StatusBadge, Stars, Spark, ImgPh,
  navItems, channelMap, useLocalState, exportCSV, printToPDF,
});
