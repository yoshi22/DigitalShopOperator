// @ts-nocheck
"use client";
import { cloneElement } from "react";
import Link from "next/link";
import Ring from "../../../_components/Ring";
import { I } from "../../../_components/icons";

export default function DiagnosticSamplePage() {
  return (
    <div style={{ background: "var(--bg)", padding: "28px 28px 48px", fontFamily: "var(--font-jp)" }}>
      {/* Cover */}
      <div className="tc-card" style={{ padding: 28, marginBottom: 16, background: "linear-gradient(180deg, var(--surface) 0%, var(--p-50) 220%)", position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <span className="tc-badge tc-badge-mute">無料診断レポート（サンプル）</span>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>2026年5月10日 作成</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>美容室 / 表参道</div>
            <h1 style={{ fontSize: 28, margin: "4px 0 4px", letterSpacing: "-.01em" }}>Salon Lumo 表参道</h1>
            <div style={{ fontSize: 12.5, color: "var(--muted)" }}>Googleマップ評価 4.6 ★ ・ 口コミ 287件 ・ 競合3店舗中 3位</div>
          </div>
          <div className="tc-logo" style={{ fontSize: 13 }}>
            <span className="tc-logo-mark"></span>
            <span>デジタル店長</span>
          </div>
        </div>

        <div style={{ marginTop: 24, padding: 22, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, display: "grid", gridTemplateColumns: "auto 1px 1fr auto", gap: 24, alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Ring value={56} size={88} />
            <div>
              <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 600 }}>総合スコア</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 2 }}>
                <span className="tc-num" style={{ fontSize: 30, fontWeight: 800 }}>56</span>
                <span style={{ color: "var(--muted)", fontWeight: 600, fontSize: 14 }}>/ 100</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--warn)", fontWeight: 700, marginTop: 2 }}>改善余地：高</div>
            </div>
          </div>
          <div style={{ background: "var(--line)", height: 60 }} />
          <div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, marginBottom: 6 }}>業界平均との比較（美容室・東京都内）</div>
            <div style={{ display: "flex", gap: 24 }}>
              <CompareBar label="貴店舗" value={56} />
              <CompareBar label="業界平均" value={64} muted />
              <CompareBar label="上位25%" value={82} muted />
            </div>
          </div>
          <Link href="/diagnostic" className="tc-btn tc-btn-primary">
            {I.download} 実際に診断を受ける
          </Link>
        </div>
      </div>

      {/* Score grid */}
      <div className="tc-card" style={{ padding: 22, marginBottom: 16 }}>
        <SectionHead num="01" title="診断項目別スコア" sub="5つの観点で店舗のオンライン状態を評価しました。" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginTop: 18 }}>
          {[
            { t: "Googleマップ情報", v: 72, hint: "営業時間・属性は整備済。写真カテゴリに不足あり。" },
            { t: "口コミ対応",      v: 45, hint: "返信率45%。低評価への返信が3件未対応。" },
            { t: "写真・投稿",      v: 38, hint: "Google投稿が42日間停止。写真更新も低頻度。" },
            { t: "予約導線",        v: 64, hint: "予約ボタンあり。ただしモバイル動線が長い。" },
            { t: "競合比較",        v: 50, hint: "近隣3店舗中3位。投稿頻度・写真数で劣後。" },
          ].map((d, i) => <DiagItem key={i} {...d} />)}
        </div>
      </div>

      {/* Priority actions */}
      <div className="tc-card" style={{ padding: 22, marginBottom: 16 }}>
        <SectionHead num="02" title="今月やるべき施策" sub="改善余地と効果見込みから、優先度を提案します。" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, marginTop: 16 }}>
          {[
            { p: "高", t: "未返信の低評価3件への返信", impact: "口コミスコア +12 見込み", time: "1〜2日", risk: true },
            { p: "高", t: "Google投稿の再開（週1〜2本）", impact: "マップ閲覧 +15〜20% 見込み", time: "週次運用" },
            { p: "中", t: "スタイリスト紹介ページの追加", impact: "予約率 +8% 見込み", time: "2週間" },
            { p: "中", t: "施術メニューの初心者向け書き直し", impact: "問合せ削減・客単価安定", time: "2週間" },
          ].map((a, i) => <ActionCard key={i} {...a} />)}
        </div>
      </div>

      {/* CTA */}
      <div style={{ borderRadius: 16, padding: 28, background: "var(--p-700)", color: "#fff", display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 12, color: "var(--p-200)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 6 }}>NEXT STEP</div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-.01em" }}>上記の施策、私たちが代わりに運用します。</div>
          <div style={{ fontSize: 13.5, color: "rgba(255,255,255,.78)", marginTop: 6, lineHeight: 1.7 }}>
            あなたの店舗の実際のスコアを確認して、今月やるべき施策をご提案します。
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Link href="/pricing" className="tc-btn" style={{ background: "rgba(255,255,255,.12)", color: "#fff", border: "1px solid rgba(255,255,255,.25)", padding: "12px 18px" }}>プランを比較</Link>
          <Link href="/diagnostic" className="tc-btn" style={{ background: "#fff", color: "var(--p-700)", padding: "12px 18px" }}>無料診断を受ける {I.arrowR}</Link>
        </div>
      </div>
    </div>
  );
}

function SectionHead({ num, title, sub }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 26, height: 26, borderRadius: 7, background: "var(--p-50)", color: "var(--p-700)", display: "grid", placeItems: "center", fontFamily: "var(--font-num)", fontSize: 11, fontWeight: 800 }}>{num}</span>
        <div style={{ fontSize: 16, fontWeight: 700 }}>{title}</div>
      </div>
      <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 6 }}>{sub}</div>
    </div>
  );
}

function CompareBar({ label, value, muted }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: muted ? "var(--muted)" : "var(--p-700)", fontWeight: 600 }}>
        <span>{label}</span><span className="tc-num">{value}</span>
      </div>
      <div className="tc-meter" style={{ marginTop: 4 }}>
        <span style={{ width: `${value}%`, background: muted ? "var(--muted-2)" : "var(--p-500)" }} />
      </div>
    </div>
  );
}

function DiagItem({ t, v, hint }) {
  const tone = v >= 70 ? "ok" : v >= 50 ? "warn" : "risk";
  const color = tone === "ok" ? "var(--p-500)" : tone === "warn" ? "#C99136" : "#C8634F";
  const bg = tone === "ok" ? "var(--p-50)" : tone === "warn" ? "var(--warn-bg)" : "var(--risk-bg)";
  return (
    <div style={{ padding: 16, borderRadius: 12, background: "var(--surface-2)", border: "1px solid var(--line)" }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink-2)", minHeight: 36 }}>{t}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, margin: "8px 0 2px" }}>
        <span className="tc-num" style={{ fontSize: 28, fontWeight: 800, color }}>{v}</span>
        <span style={{ fontSize: 12, color: "var(--muted-2)", fontWeight: 600 }}>/100</span>
      </div>
      <div className="tc-meter" style={{ marginBottom: 10 }}>
        <span style={{ width: `${v}%`, background: color }} />
      </div>
      <div style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.6, padding: "8px 10px", background: bg, borderRadius: 6 }}>{hint}</div>
    </div>
  );
}

function ActionCard({ p, t, impact, time, risk }) {
  const tone = p === "高" ? "risk" : p === "中" ? "warn" : "info";
  return (
    <div style={{ padding: 14, borderRadius: 10, background: "var(--surface-2)", border: "1px solid var(--line)", display: "flex", gap: 12 }}>
      <div style={{ width: 44, flex: "0 0 auto", textAlign: "center", padding: "8px 4px", borderRadius: 8, background: tone === "risk" ? "#FAEDEA" : tone === "warn" ? "#FBF2DF" : "#ECF1F6", color: tone === "risk" ? "#802F26" : tone === "warn" ? "#7A5418" : "var(--info)" }}>
        <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: ".06em" }}>優先度</div>
        <div style={{ fontSize: 17, fontWeight: 800 }}>{p}</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{t}</span>
          {risk && <span className="tc-risk-chip">要確認</span>}
        </div>
        <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 6 }}>効果見込み：<b style={{ color: "var(--p-600)" }}>{impact}</b></div>
        <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>所要：{time}</div>
      </div>
    </div>
  );
}
