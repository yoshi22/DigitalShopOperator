// @ts-nocheck
"use client";
import { useState } from "react";
import { cloneElement } from "react";
import TopBar from "../../../_components/TopBar";
import KpiCard from "../../../_components/KpiCard";
import { I } from "../../../_components/icons";

const STORES_DATA = [
  { id: 1, name: "Salon Lumo 表参道", type: "美容室",        plan: "Standard", score: 56, tasks: 8,  pending: 3, risk: 1, rep: "佐藤由香" },
  { id: 2, name: "Bloom Nail 渋谷",   type: "ネイルサロン",  plan: "Light",    score: 74, tasks: 3,  pending: 0, risk: 0, rep: "田島涼" },
  { id: 3, name: "EBINA SPA 銀座",    type: "エステ",        plan: "Standard", score: 68, tasks: 5,  pending: 2, risk: 0, rep: "中野めぐみ" },
  { id: 4, name: "atelier 25 表参道", type: "美容室",        plan: "Pro",      score: 82, tasks: 10, pending: 1, risk: 0, rep: "佐藤由香" },
  { id: 5, name: "café omote",        type: "カフェ",        plan: "Light",    score: 61, tasks: 4,  pending: 4, risk: 2, rep: "田島涼" },
  { id: 6, name: "湯島ゆかり",        type: "体験型店舗",    plan: "Standard", score: 71, tasks: 6,  pending: 1, risk: 0, rep: "中野めぐみ" },
  { id: 7, name: "Trim & Trim 吉祥寺", type: "トリミング",   plan: "Light",    score: 58, tasks: 3,  pending: 0, risk: 1, rep: "田島涼" },
  { id: 8, name: "Body Lab 新宿",     type: "パーソナルジム", plan: "Standard", score: 77, tasks: 7,  pending: 2, risk: 0, rep: "佐藤由香" },
];

export default function StoresListPage() {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("all");

  const data = STORES_DATA.filter(s =>
    (planFilter === "all" || s.plan === planFilter) &&
    (search === "" || s.name.includes(search) || s.type.includes(search))
  );

  return (
    <>
      <TopBar sub="Stores" title="店舗一覧"
        right={
          <button className="tc-btn tc-btn-primary tc-btn-sm">{I.plus} 新規店舗を追加</button>
        }
      />
      <div className="tc-scroll" style={{ flex: 1, padding: 24, overflow: "auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
          <KpiCard label="管理店舗数" value="8" unit="店舗" delta="今月+1" />
          <KpiCard label="承認待ち合計" value="13" unit="件" deltaTone="warn" delta="要対応" />
          <KpiCard label="リスクアラート" value="4" unit="件" deltaTone="risk" />
          <KpiCard label="今月レポート未送付" value="2" unit="店舗" deltaTone="warn" />
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "var(--surface)", border: "1px solid var(--line)",
            borderRadius: 8, padding: "7px 12px", flex: "0 0 260px",
          }}>
            {I.search}
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="店舗名・業種で検索" style={{
              border: "none", outline: "none", fontSize: 13, flex: 1,
              background: "transparent", fontFamily: "var(--font-jp)",
            }} />
          </div>
          {["all", "Light", "Standard", "Pro"].map(p => (
            <button key={p} onClick={() => setPlanFilter(p)} className={`tc-btn tc-btn-${planFilter === p ? "secondary" : "ghost"} tc-btn-sm`}>
              {p === "all" ? "すべて" : p}
            </button>
          ))}
        </div>

        <div className="tc-card" style={{ overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--line)", background: "var(--surface-2)" }}>
                {["店舗名", "業種", "プラン", "スコア", "今月タスク", "承認待ち", "リスク", "担当"].map(h => (
                  <th key={h} style={{ padding: "12px 16px", fontWeight: 700, fontSize: 11.5, color: "var(--muted)", textAlign: "left", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map(s => (
                <tr key={s.id} style={{ borderBottom: "1px solid var(--line)", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--bg-soft)"}
                  onMouseLeave={e => e.currentTarget.style.background = ""}>
                  <td style={{ padding: "12px 16px", fontWeight: 600 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: "linear-gradient(135deg, var(--p-100), var(--p-200))",
                        display: "grid", placeItems: "center", color: "var(--p-700)", flexShrink: 0,
                      }}>{cloneElement(I.scissors, { size: 15, sw: 1.5 })}</div>
                      {s.name}
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--ink-2)" }}>{s.type}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span className={`tc-badge tc-badge-${s.plan === "Pro" ? "ok" : s.plan === "Standard" ? "info" : "mute"}`}>{s.plan}</span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div className="tc-meter" style={{ width: 60 }}><span style={{ width: `${s.score}%` }} /></div>
                      <span className="tc-num" style={{ fontWeight: 700, fontSize: 13 }}>{s.score}</span>
                    </div>
                  </td>
                  <td className="tc-num" style={{ padding: "12px 16px", fontWeight: 600 }}>{s.tasks}件</td>
                  <td style={{ padding: "12px 16px" }}>
                    {s.pending > 0
                      ? <span className="tc-badge tc-badge-warn">{s.pending}件</span>
                      : <span style={{ fontSize: 11.5, color: "var(--muted)" }}>なし</span>}
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    {s.risk > 0
                      ? <span className="tc-risk-chip">{s.risk}件</span>
                      : <span style={{ fontSize: 11.5, color: "var(--muted)" }}>—</span>}
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <div className="tc-avatar" style={{ display: "inline-flex", width: 26, height: 26, fontSize: 10 }}>
                      {s.rep.slice(0, 1)}
                    </div>
                    <span style={{ marginLeft: 8, fontSize: 12, color: "var(--ink-2)" }}>{s.rep}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
