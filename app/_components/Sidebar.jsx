"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { I } from "./icons";

const navItems = [
  { href: "/operator",              jp: "ダッシュボード",  icon: I.home,   badge: null },
  { href: "/operator/stores",       jp: "店舗",          icon: I.store,  badge: null },
  { href: "/operator/reviews",      jp: "口コミ",        icon: I.chat,   badge: null },
  { href: "/operator/calendar",     jp: "投稿カレンダー", icon: I.cal,    badge: null },
  { href: "/operator/approvals",    jp: "承認",          icon: I.check,  badge: 7 },
  { href: "/operator/reports",      jp: "レポート",       icon: I.doc,    badge: null },
  { href: "/operator/competitors",  jp: "競合分析",       icon: I.chart,  badge: null },
  { href: "/operator/templates",    jp: "テンプレート",   icon: I.layers, badge: null },
  { href: "/operator/settings",     jp: "設定",          icon: I.cog,    badge: null },
];

export default function Sidebar({ w = 224 }) {
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/operator" ? pathname === "/operator" : pathname.startsWith(href);

  return (
    <aside style={{
      width: w, flex: `0 0 ${w}px`, height: "100%",
      background: "var(--surface-2)",
      borderRight: "1px solid var(--line)",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ padding: "18px 18px 10px", display: "flex", alignItems: "center" }}>
        <div className="tc-logo" style={{ fontSize: 14 }}>
          <span className="tc-logo-mark"></span>
          <span>デジタル店長</span>
        </div>
      </div>
      <div style={{ padding: "8px 12px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "var(--surface)", border: "1px solid var(--line)",
          borderRadius: 8, padding: "7px 10px",
          color: "var(--muted)", fontSize: 12,
        }}>
          {I.search}<span>店舗・口コミ検索</span>
          <span style={{ marginLeft: "auto", fontSize: 10, padding: "1px 5px", border: "1px solid var(--line-2)", borderRadius: 4 }}>⌘K</span>
        </div>
      </div>
      <nav style={{ flex: 1, padding: "6px 8px", overflow: "auto" }} className="tc-scroll">
        <div className="tc-side-section">運用</div>
        {navItems.slice(0, 6).map(n => <SideItem key={n.href} item={n} active={isActive(n.href)} />)}
        <div className="tc-side-section">分析</div>
        {navItems.slice(6, 8).map(n => <SideItem key={n.href} item={n} active={isActive(n.href)} />)}
        <div className="tc-side-section">設定</div>
        {navItems.slice(8).map(n => <SideItem key={n.href} item={n} active={isActive(n.href)} />)}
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
}

function SideItem({ item, active }) {
  return (
    <Link href={item.href} style={{
      display: "flex", alignItems: "center", gap: 10,
      width: "100%", padding: "8px 10px",
      background: active ? "var(--p-50)" : "transparent",
      color: active ? "var(--p-700)" : "var(--ink-2)",
      borderRadius: 8,
      fontSize: 13, fontWeight: active ? 600 : 500,
      textDecoration: "none",
      transition: "background .12s",
    }}>
      <span style={{ width: 16, height: 16, display: "grid", placeItems: "center", color: active ? "var(--p-600)" : "var(--muted)" }}>{item.icon}</span>
      <span>{item.jp}</span>
      {item.badge && (
        <span style={{ marginLeft: "auto", fontSize: 10.5, fontWeight: 700,
          background: "var(--p-500)", color: "#fff", borderRadius: 999,
          padding: "1px 7px"
        }}>{item.badge}</span>
      )}
    </Link>
  );
}
