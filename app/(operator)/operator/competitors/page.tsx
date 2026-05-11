// @ts-nocheck
"use client";
import { useState } from "react";
import TopBar from "../../../_components/TopBar";
import Stars from "../../../_components/Stars";
import ChannelChip from "../../../_components/ChannelChip";
import { I } from "../../../_components/icons";

const rows = [
  { name: "Salon Lumo 表参道",   rating: 4.6, reviews: 287, posts: 0,  photos: 18, replyRate: 42, self: true  },
  { name: "hair studio A",       rating: 4.7, reviews: 412, posts: 12, photos: 34, replyRate: 88, self: false },
  { name: "omotesando beauty B", rating: 4.5, reviews: 198, posts: 8,  photos: 22, replyRate: 65, self: false },
  { name: "atelier hair C",      rating: 4.4, reviews: 156, posts: 6,  photos: 19, replyRate: 72, self: false },
];

export default function CompetitorsPage() {
  const [store, setStore] = useState("Salon Lumo 表参道");

  return (
    <>
      <TopBar sub="Competitors" title="競合分析"
        right={
          <div style={{ display: "flex", gap: 8 }}>
            <button className="tc-btn tc-btn-secondary tc-btn-sm">Salon Lumo 表参道 ▾</button>
            <button className="tc-btn tc-btn-secondary tc-btn-sm">{I.plus} 競合を追加</button>
          </div>
        }
      />
      <div className="tc-scroll" style={{ flex: 1, padding: 24, overflow: "auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
          {[
            { label: "競合内順位",  value: "3/4位",  delta: "投稿数が最下位",   tone: "risk" },
            { label: "評価差",      value: "+0.1",   delta: "競合最高 4.7",     tone: "warn" },
            { label: "投稿頻度差",  value: "-8.7本", delta: "競合平均 8.7本/月", tone: "risk" },
            { label: "返信率差",    value: "-33%",   delta: "競合最高 88%",     tone: "risk" },
          ].map((k, i) => (
            <div key={i} className="tc-card" style={{ padding: 16 }}>
              <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>{k.label}</div>
              <div className="tc-num" style={{ fontSize: 24, fontWeight: 800, marginTop: 6, color: k.tone === "risk" ? "var(--risk)" : "var(--warn)" }}>{k.value}</div>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{k.delta}</div>
            </div>
          ))}
        </div>

        <div className="tc-card" style={{ marginBottom: 16, overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)", fontSize: 14, fontWeight: 700 }}>店舗比較</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--line)" }}>
                {["店舗", "評価", "口コミ数", "投稿/月", "写真枚数", "返信率"].map(h => (
                  <th key={h} style={{ padding: "10px 18px", fontWeight: 700, fontSize: 11.5, color: "var(--muted)", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} style={{ borderBottom: "1px solid var(--line)", background: r.self ? "var(--p-50)" : "transparent" }}>
                  <td style={{ padding: "12px 18px", fontWeight: r.self ? 700 : 500, color: r.self ? "var(--p-700)" : "var(--ink)" }}>
                    {r.name}{r.self ? " （自店舗）" : ""}
                  </td>
                  <td style={{ padding: "12px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <Stars value={Math.floor(r.rating)} size={12} />
                      <span className="tc-num" style={{ fontWeight: 700 }}>{r.rating}</span>
                    </div>
                  </td>
                  <td className="tc-num" style={{ padding: "12px 18px" }}>{r.reviews}</td>
                  <td style={{ padding: "12px 18px" }}>
                    <span className="tc-num" style={{ fontWeight: 700, color: r.self && r.posts === 0 ? "var(--risk)" : "var(--ink)" }}>{r.posts}本</span>
                  </td>
                  <td className="tc-num" style={{ padding: "12px 18px" }}>{r.photos}</td>
                  <td style={{ padding: "12px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div className="tc-meter" style={{ width: 56 }}>
                        <span style={{ width: `${r.replyRate}%`, background: r.replyRate >= 70 ? "var(--p-500)" : r.replyRate >= 50 ? "#C99136" : "#C8634F" }} />
                      </div>
                      <span className="tc-num">{r.replyRate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="tc-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>競合に対する改善アクション</div>
          <div style={{ display: "grid", gap: 10 }}>
            {[
              { priority: "高", t: "Google投稿を週1本ペースで開始",    detail: "競合平均の8.7本/月に追いつくため、Google投稿を週1本（月4本）から始める。", ch: "google" },
              { priority: "高", t: "口コミ返信漏れを2週間で解消",       detail: "現在の42%から80%以上へ。返信待ち18件を優先的に対応する。",               ch: "google" },
              { priority: "中", t: "店内・スタイリスト写真を5枚追加",   detail: "直近6ヶ月で写真更新なし。競合は平均22枚以上保有。",                        ch: "insta" },
            ].map((a, i) => (
              <div key={i} style={{ padding: "12px 16px", borderRadius: 10, background: "var(--surface-2)", border: "1px solid var(--line)", display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span className={`tc-badge tc-badge-${a.priority === "高" ? "risk" : "warn"}`} style={{ flexShrink: 0, marginTop: 2 }}>{a.priority}</span>
                <ChannelChip id={a.ch} size="sm" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{a.t}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.65, marginTop: 4 }}>{a.detail}</div>
                </div>
                <button className="tc-btn tc-btn-secondary tc-btn-xs" style={{ flexShrink: 0 }}>施策を追加</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
