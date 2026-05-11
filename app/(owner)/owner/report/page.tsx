// @ts-nocheck
"use client";
import { cloneElement } from "react";
import { useLocalState } from "../../../_components/useLocalState";
import { I } from "../../../_components/icons";
import Ring from "../../../_components/Ring";

const REPORT_KPIS = [
  { label: "総合スコア",    value: 56,  prev: 49,  max: 100, unit: "pt", color: "var(--p-500)" },
  { label: "Googleレビュー", value: 3.8, prev: 3.5, max: 5,   unit: "★", color: "#E6A817" },
  { label: "投稿本数",      value: 9,   prev: 7,   max: 20,  unit: "本", color: "#3A7BC8" },
  { label: "口コミ返信率",  value: 72,  prev: 55,  max: 100, unit: "%",  color: "#5BA08C" },
  { label: "写真更新",      value: 14,  prev: 8,   max: 30,  unit: "枚", color: "#7B68C8" },
  { label: "MEO順位",       value: 4,   prev: 7,   max: 10,  unit: "位", color: "#E06B5A", invert: true },
];

const NEXT_ACTIONS = [
  { id: "na1", done: false, text: "梅雨時期の雨の日キャンペーンを準備する（6月中旬）" },
  { id: "na2", done: false, text: "スタイリスト紹介投稿を週2回ペースで継続する" },
  { id: "na3", done: true,  text: "低評価口コミ (K.M.様) への返信を投稿する" },
  { id: "na4", done: false, text: "Googleビジネスプロフィールに春メニュー写真を追加する" },
  { id: "na5", done: false, text: "LINE公式アカウントの友達追加QRを店内に設置する" },
  { id: "na6", done: true,  text: "月次レポートをオーナーに共有する" },
];

const INITIAL_CHECKS = NEXT_ACTIONS.reduce((a, n) => ({ ...a, [n.id]: n.done }), {});

export default function ReportMobilePage() {
  const [checks, setChecks] = useLocalState("dso:report-checks", INITIAL_CHECKS);
  const doneCount = Object.values(checks).filter(Boolean).length;

  const toggle = (id) => setChecks(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={{ maxWidth: 420, margin: "0 auto", height: "100vh", background: "var(--bg)", fontFamily: "var(--font-jp)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "12px 16px 14px", background: "var(--surface)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="tc-logo-mark" style={{ width: 28, height: 28 }}></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>Salon Lumo 表参道</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>2026年4月 月次レポート</div>
          </div>
          <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ padding: 6 }}>
            {cloneElement(I.download, { size: 16 })}
          </button>
        </div>
      </div>

      <div className="tc-scroll" style={{ flex: 1, overflow: "auto" }}>
        <div style={{ padding: "16px 14px 0", display: "flex", alignItems: "center", gap: 16 }}>
          <Ring value={56} size={72} stroke={6} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>総合スコア 56 pt</div>
            <div style={{ fontSize: 11.5, color: "var(--p-600)", fontWeight: 600, marginTop: 2 }}>先月比 +7pt 改善</div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, lineHeight: 1.6 }}>
              口コミ返信率・投稿頻度が<br />特に改善しました
            </div>
          </div>
        </div>

        <div style={{ padding: "14px 14px 0" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, letterSpacing: ".06em" }}>各指標の推移</div>
          <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
            {REPORT_KPIS.map((k, i) => {
              const improved = k.invert ? k.value < k.prev : k.value > k.prev;
              const diff = k.invert ? k.prev - k.value : k.value - k.prev;
              const pct = Math.min((k.value / k.max) * 100, 100);
              return (
                <div key={k.label} style={{
                  padding: "12px 14px",
                  borderBottom: i < REPORT_KPIS.length - 1 ? "1px solid var(--line)" : "none",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 600, flex: 1 }}>{k.label}</span>
                    <span style={{ fontFamily: "var(--font-num)", fontSize: 17, fontWeight: 700, color: k.color }}>{k.value}</span>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{k.unit}</span>
                    <span style={{
                      fontSize: 10.5, fontWeight: 700,
                      color: improved ? "var(--p-600)" : "var(--risk)",
                      background: improved ? "var(--p-50)" : "#FFEDEF",
                      padding: "1px 6px", borderRadius: 999,
                    }}>
                      {improved ? "+" : "-"}{Math.abs(diff)}{k.unit}
                    </span>
                  </div>
                  <div style={{ height: 4, borderRadius: 2, background: "var(--bg-soft)" }}>
                    <div style={{ width: `${pct}%`, height: "100%", borderRadius: 2, background: k.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ padding: "16px 14px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", letterSpacing: ".06em", flex: 1 }}>来月の施策チェックリスト</div>
            <span style={{ fontSize: 11, color: "var(--p-600)", fontWeight: 600 }}>{doneCount}/{NEXT_ACTIONS.length}</span>
          </div>
          <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
            {NEXT_ACTIONS.map((a, i) => (
              <button key={a.id} onClick={() => toggle(a.id)} style={{
                width: "100%", textAlign: "left", display: "flex", alignItems: "flex-start", gap: 10,
                padding: "12px 14px", border: "none", cursor: "pointer", fontFamily: "var(--font-jp)",
                background: checks[a.id] ? "var(--p-50)" : "var(--surface)",
                borderBottom: i < NEXT_ACTIONS.length - 1 ? "1px solid var(--line)" : "none",
              }}>
                <div style={{
                  width: 18, height: 18, borderRadius: 4, flex: "0 0 auto", marginTop: 1,
                  background: checks[a.id] ? "var(--p-500)" : "transparent",
                  border: checks[a.id] ? "none" : "2px solid var(--line-2)",
                  display: "grid", placeItems: "center", color: "#fff",
                }}>
                  {checks[a.id] && cloneElement(I.check, { size: 11, sw: 2.5 })}
                </div>
                <div style={{
                  fontSize: 12.5, lineHeight: 1.6, flex: 1,
                  color: checks[a.id] ? "var(--muted)" : "var(--ink)",
                  textDecoration: checks[a.id] ? "line-through" : "none",
                }}>{a.text}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "16px 14px 28px" }}>
          <button className="tc-btn tc-btn-secondary" style={{ width: "100%", justifyContent: "center", gap: 8 }}>
            {cloneElement(I.download, { size: 15 })}
            PDFレポートをダウンロード
          </button>
        </div>
      </div>
    </div>
  );
}
