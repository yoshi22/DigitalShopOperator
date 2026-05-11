// @ts-nocheck
"use client";
import { cloneElement } from "react";
import { useLocalState } from "../../../_components/useLocalState";
import { I } from "../../../_components/icons";

const NOTIFS = [
  { id: "n1", icon: "warn",  text: "新しい低評価口コミが届きました（★2）",       time: "11分前", unread: true },
  { id: "n2", icon: "check", text: "Instagram投稿が承認されました",              time: "1時間前", unread: true },
  { id: "n3", icon: "bell",  text: "5月の月次レポートが完成しました",             time: "昨日",   unread: false },
  { id: "n4", icon: "cal",   text: "明日の投稿スケジュールを確認してください",    time: "昨日",   unread: false },
];

export default function OwnerMobilePage() {
  const [queue] = useLocalState("dso:approval-queue", []);
  const pendingCount = Array.isArray(queue) ? queue.length : 0;

  return (
    <div style={{ maxWidth: 420, margin: "0 auto", height: "100vh", background: "var(--bg)", fontFamily: "var(--font-jp)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "12px 16px 14px", background: "var(--surface)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="tc-logo-mark" style={{ width: 28, height: 28 }}></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>Salon Lumo 表参道</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>おはようございます、山田オーナー</div>
          </div>
          <div style={{ position: "relative" }}>
            <button className="tc-btn tc-btn-ghost tc-btn-xs" style={{ padding: 6 }}>{I.bell}</button>
            <span style={{ position: "absolute", top: 2, right: 2, width: 8, height: 8, borderRadius: "50%", background: "var(--risk)", border: "2px solid var(--surface)" }} />
          </div>
        </div>
      </div>

      <div className="tc-scroll" style={{ flex: 1, overflow: "auto" }}>
        {pendingCount > 0 && (
          <div style={{ margin: "14px 14px 0", padding: "14px 16px", background: "var(--p-50)", borderRadius: 12, border: "1px solid var(--p-200)", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--p-500)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 18, flex: "0 0 auto" }}>
              {pendingCount}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>確認待ちの項目があります</div>
              <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 2 }}>投稿・キャンペーン・返信を承認してください</div>
            </div>
            {cloneElement(I.arrowR, { size: 16 })}
          </div>
        )}

        <div style={{ padding: "14px 14px 0" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, letterSpacing: ".06em" }}>今月のスコア</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "総合スコア", value: "56", max: 100, unit: "pt",  color: "var(--p-500)" },
              { label: "口コミ評価", value: "3.8", max: 5,  unit: "★",  color: "#E6A817" },
              { label: "投稿数",     value: "9",  max: 20,  unit: "件",  color: "#3A7BC8" },
              { label: "返信率",     value: "72", max: 100, unit: "%",   color: "#5BA08C" },
            ].map(k => (
              <div key={k.label} className="tc-card" style={{ padding: "12px 14px" }}>
                <div style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 600, marginBottom: 6 }}>{k.label}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
                  <span style={{ fontSize: 24, fontFamily: "var(--font-num)", fontWeight: 700, color: k.color }}>{k.value}</span>
                  <span style={{ fontSize: 11, color: "var(--muted)" }}>{k.unit}</span>
                </div>
                <div style={{ marginTop: 8, height: 4, borderRadius: 2, background: "var(--bg-soft)" }}>
                  <div style={{ width: `${(parseFloat(k.value) / k.max) * 100}%`, height: "100%", borderRadius: 2, background: k.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: "16px 14px 0" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, letterSpacing: ".06em" }}>最近の通知</div>
          <div className="tc-card" style={{ padding: 0, overflow: "hidden" }}>
            {NOTIFS.map((n, i) => (
              <div key={n.id} style={{
                display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 14px",
                borderBottom: i < NOTIFS.length - 1 ? "1px solid var(--line)" : "none",
                background: n.unread ? "var(--p-50)" : "transparent",
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", flex: "0 0 auto",
                  background: n.icon === "warn" ? "#FFEDEF" : n.icon === "check" ? "var(--p-50)" : "var(--bg-soft)",
                  color: n.icon === "warn" ? "var(--risk)" : n.icon === "check" ? "var(--p-600)" : "var(--muted)",
                  display: "grid", placeItems: "center",
                }}>
                  {n.icon === "warn"  ? cloneElement(I.warn,  { size: 14 }) :
                   n.icon === "check" ? cloneElement(I.check, { size: 14 }) :
                   n.icon === "cal"   ? cloneElement(I.cal,   { size: 14 }) :
                                        cloneElement(I.bell,  { size: 14 })}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, lineHeight: 1.5, fontWeight: n.unread ? 600 : 400 }}>{n.text}</div>
                  <div style={{ fontSize: 10.5, color: "var(--muted)", marginTop: 3 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: "16px 14px 24px" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)", marginBottom: 10, letterSpacing: ".06em" }}>クイックアクセス</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "承認キュー",    icon: I.check, badge: pendingCount },
              { label: "口コミ返信",    icon: I.chat,  badge: 2 },
              { label: "月次レポート",  icon: I.doc,   badge: null },
              { label: "投稿カレンダー", icon: I.cal,   badge: null },
            ].map(q => (
              <button key={q.label} className="tc-card" style={{ padding: "12px 14px", textAlign: "left", display: "flex", alignItems: "center", gap: 8, cursor: "pointer", border: "none", background: "var(--surface)", borderRadius: 12, fontFamily: "var(--font-jp)" }}>
                <span style={{ color: "var(--p-600)" }}>{q.icon}</span>
                <span style={{ fontSize: 13, fontWeight: 500, flex: 1 }}>{q.label}</span>
                {q.badge ? (
                  <span style={{ fontSize: 10.5, fontWeight: 700, background: "var(--p-500)", color: "#fff", borderRadius: 999, padding: "1px 6px" }}>{q.badge}</span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
