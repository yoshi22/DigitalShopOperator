// @ts-nocheck
"use client";
import { cloneElement } from "react";
import KpiCard from "../../_components/KpiCard";
import ChannelChip from "../../_components/ChannelChip";
import { useLocalState } from "../../_components/useLocalState";
import { I } from "../../_components/icons";

export default function OwnerPCDashboardPage() {
  const [approvedIds, setApprovedIds] = useLocalState("dso:owner-approved", []);

  const tasks = [
    { id: "t1", ch: "insta",  t: "スタイリスト紹介 / KENTA を確認", due: "本日", risk: false },
    { id: "t2", ch: "google", t: "低評価返信案 (★2) を確認",        due: "本日", risk: true  },
    { id: "t3", ch: "line",   t: "雨の日キャンペーン条件を確認",     due: "明日", risk: true  },
  ];
  const pending = tasks.filter(t => !approvedIds.includes(t.id));

  return (
    <div style={{ padding: 0 }}>
      {/* Header */}
      <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)", padding: "16px 40px", display: "flex", alignItems: "center", gap: 16 }}>
        <span className="tc-logo-mark" style={{ width: 30, height: 30 }}></span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 600 }}>店舗オーナー様</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Salon Lumo 表参道</div>
        </div>
        <button className="tc-btn tc-btn-ghost tc-btn-sm">{I.bell}</button>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Googleマップ閲覧", value: "2,847", delta: "+18%",  deltaTone: "ok" },
            { label: "経路検索",          value: "412",   delta: "+12%",  deltaTone: "ok" },
            { label: "新規口コミ",        value: "6",     delta: "+6件",  deltaTone: "ok" },
            { label: "口コミ返信率",      value: "42%",   delta: "要改善", deltaTone: "risk" },
          ].map((k, i) => <KpiCard key={i} {...k} />)}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}>
          <div>
            <div className="tc-card" style={{ padding: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>本日確認が必要な項目</div>
                {pending.length > 0
                  ? <span className="tc-badge tc-badge-warn">{pending.length}件</span>
                  : <span className="tc-badge tc-badge-ok">完了</span>}
                <span style={{ fontSize: 12, color: "var(--muted)", marginLeft: "auto" }}>※ 承認後に公開されます</span>
              </div>
              {pending.length === 0 ? (
                <div style={{ textAlign: "center", padding: "24px 0", color: "var(--muted)" }}>
                  {cloneElement(I.check, { size: 28, sw: 1.5 })}
                  <div style={{ marginTop: 10, fontSize: 13 }}>本日の確認はすべて完了しています</div>
                </div>
              ) : pending.map((t, i) => (
                <div key={t.id} style={{
                  padding: "14px 16px", marginBottom: 10, borderRadius: 12,
                  background: t.risk ? "#FFF6F2" : "var(--surface-2)",
                  border: `1px solid ${t.risk ? "#F2C9BE" : "var(--line)"}`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <ChannelChip id={t.ch} size="sm" />
                    <span style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600 }}>{t.due}</span>
                    {t.risk && <span className="tc-risk-chip" style={{ marginLeft: "auto" }}>要確認</span>}
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 12 }}>{t.t}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ flex: 1, justifyContent: "center" }}>修正を依頼</button>
                    <button className="tc-btn tc-btn-primary tc-btn-sm" style={{ flex: 1, justifyContent: "center" }}
                      onClick={() => setApprovedIds(prev => [...prev, t.id])}>
                      {I.check} 承認する
                    </button>
                  </div>
                </div>
              ))}
              {pending.length > 0 && (
                <div style={{ marginTop: 8, padding: "10px 14px", background: "var(--warn-bg)", borderRadius: 8, border: "1px solid #EBD9A7", fontSize: 12, color: "#5C4111" }}>
                  ⚠️ 価格・営業時間・割引条件が含まれる場合は必ずご確認ください。
                </div>
              )}
            </div>

            <div className="tc-card" style={{ padding: 22, marginTop: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>2026年4月 月次レポート</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                {[["マップ閲覧","2,847","+18%"],["経路検索","412","+12%"],["電話クリック","89","+9%"],["新規口コミ","6","+6件"]].map(([l,v,d]) => (
                  <div key={l} style={{ background: "var(--surface-2)", borderRadius: 8, padding: "10px 12px", border: "1px solid var(--line)" }}>
                    <div style={{ fontSize: 10.5, color: "var(--muted)", fontWeight: 600 }}>{l}</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 2 }}>
                      <span className="tc-num" style={{ fontSize: 18, fontWeight: 700 }}>{v}</span>
                      <span style={{ fontSize: 10.5, color: "var(--p-600)", fontWeight: 700 }}>{d}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="tc-btn tc-btn-secondary tc-btn-sm" style={{ width: "100%", justifyContent: "center" }}>
                詳細レポートを見る {I.arrowR}
              </button>
            </div>
          </div>

          <div className="tc-card" style={{ padding: 22, alignSelf: "start" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              {cloneElement(I.sparkle, { size: 16 })}
              <div style={{ fontSize: 15, fontWeight: 700 }}>来月の重点施策</div>
              <span className="tc-badge tc-badge-mute">AI提案</span>
            </div>
            {[
              { t: "初回カット＋カラー訴求", detail: "新規客向けGoogle投稿を週1本アップ。来月の新規予約+10%見込み。", ch: "google" },
              { t: "スタイリスト紹介投稿",   detail: "Instagram でKENTA・YUI各1本。フォロワー接触率+25%見込み。",    ch: "insta" },
              { t: "雨の日 当日予約LINE配信", detail: "梅雨時期の閑散時間帯を埋める。予約率+8%見込み。",               ch: "line" },
            ].map((s, i) => (
              <div key={i} style={{ padding: "12px 14px", marginBottom: 10, background: "var(--surface-2)", borderRadius: 10, border: "1px solid var(--line)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <ChannelChip id={s.ch} size="sm" />
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{s.t}</div>
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6 }}>{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
