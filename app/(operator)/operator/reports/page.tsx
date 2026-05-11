// @ts-nocheck
import { cloneElement } from "react";
import TopBar from "../../../_components/TopBar";
import Spark from "../../../_components/Spark";
import { I } from "../../../_components/icons";

export const metadata = { title: "月次レポート — デジタル店長" };

export default function ReportsPage() {
  return (
    <>
      <TopBar
        sub="運用 / Monthly Report"
        title="月次レポート"
        right={
          <div style={{ display: "flex", gap: 8 }}>
            <button className="tc-btn tc-btn-secondary tc-btn-sm">{I.download} PDFで保存</button>
            <button className="tc-btn tc-btn-primary tc-btn-sm">オーナーへ送信</button>
          </div>
        }
      />
      <div className="tc-scroll" style={{ flex: 1, overflow: "auto", padding: 28 }}>
        {/* Cover */}
        <div className="tc-card" style={{ padding: 28, marginBottom: 16, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, opacity: .35, pointerEvents: "none", background: "linear-gradient(120deg, var(--p-50), transparent 60%)" }} />
          <div style={{ position: "relative", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>2026年4月 月次レポート</div>
              <h1 style={{ fontSize: 28, margin: "4px 0", letterSpacing: "-.01em" }}>Salon Lumo 表参道</h1>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>美容室 / Standardプラン / 担当: 佐藤由香</div>
            </div>
          </div>
          <div style={{ marginTop: 22, padding: "20px 22px", background: "var(--p-50)", borderRadius: 12, border: "1px solid var(--p-100)", display: "flex", gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", flex: "0 0 auto", background: "var(--p-500)", color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>店長</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--p-700)", marginBottom: 6 }}>オーナー様へひとこと</div>
              <p style={{ fontSize: 13.5, lineHeight: 1.85, color: "var(--ink-2)", margin: 0 }}>
                4月はGW前のご新規予約が増え、マップ閲覧数・経路検索・電話クリックいずれも前月比＋10%以上に伸びました。
                一方で「待ち時間」に関する低評価が3件続いており、5月は受付対応の改善案を進めます。
                次月は「スタイリスト紹介」と「初回クーポン訴求」を重点的にお届けします。
              </p>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="tc-card" style={{ padding: 22, marginBottom: 16 }}>
          <SectionHead num="01" title="今月の主要指標" sub="Googleビジネスプロフィールの行動データ（2026/04/01–04/30）" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 16 }}>
            <BigKpi label="マップ閲覧数"   value="2,847" delta="+18%" spark={[1800,1900,2100,2300,2500,2700,2847]} />
            <BigKpi label="経路検索"       value="412"   delta="+12%" spark={[280,300,320,360,380,400,412]} />
            <BigKpi label="電話クリック"   value="89"    delta="+9%"  spark={[60,65,70,75,80,85,89]} />
            <BigKpi label="Webサイト"      value="234"   delta="+22%" spark={[120,140,160,180,200,220,234]} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 12 }}>
            <BigKpi label="新規口コミ"   value="6"  delta="+6件" />
            <BigKpi label="平均評価"     value="4.6" delta="±0"  deltaTone="muted" unit="★" />
            <BigKpi label="口コミ返信率" value="92" delta="+47pt" unit="%" />
            <BigKpi label="投稿実施"     value="8"  delta="+8本" unit="本" />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div className="tc-card" style={{ padding: 22 }}>
            <SectionHead num="02" title="実施した施策" sub="今月、デジタル店長が運用代行で行った内容です。" />
            <div style={{ marginTop: 14 }}>
              {[
                ["口コミ返信",   "23件返信 / うち低評価 3件にも丁寧に対応"],
                ["Google投稿",   "週2本ペースで合計8本（GW営業案内・新色入荷など）"],
                ["Instagram投稿","5本投稿 / スタイリスト紹介を再開"],
                ["LINE配信",     "母の日キャンペーン1回配信 / 開封率62%"],
                ["メニュー整備", "夏向け施術メニュー2件を追加・写真差し替え"],
                ["情報整備",     "GW期間の営業時間更新・属性タグ4件追加"],
              ].map(([t, d], i) => (
                <div key={i} style={{ padding: "12px 0", borderTop: i ? "1px dashed var(--line-2)" : "none", display: "flex", gap: 12 }}>
                  <span style={{ color: "var(--p-500)", flex: "0 0 auto", marginTop: 2 }}>{cloneElement(I.check, { size: 16 })}</span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700 }}>{t}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6, marginTop: 2 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="tc-card" style={{ padding: 22 }}>
            <SectionHead num="03" title="低評価の主要要因" sub="評価3以下の口コミから自動分類しました。" />
            <div style={{ marginTop: 14 }}>
              {[
                ["待ち時間", 3, 50, false],
                ["価格説明",  2, 33, false],
                ["施術後の仕上がり", 1, 17, true],
              ].map(([cat, n, pct, risk], i) => (
                <div key={i} style={{ padding: "12px 0", borderTop: i ? "1px dashed var(--line-2)" : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{cat}</span>
                    {risk && <span className="tc-risk-chip">要確認</span>}
                    <span style={{ marginLeft: "auto", fontSize: 12, color: "var(--muted)" }}>{n}件</span>
                  </div>
                  <div className="tc-meter" style={{ marginTop: 6 }}>
                    <span style={{ width: `${pct}%`, background: risk ? "#C8634F" : "var(--p-500)" }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, padding: 12, background: "var(--surface-2)", borderRadius: 8, fontSize: 12, color: "var(--ink-2)", lineHeight: 1.7 }}>
              <b style={{ color: "var(--p-700)" }}>競合比較：</b>表参道エリアの同業3店舗中、口コミ件数2位、返信率1位（92%）まで改善。投稿頻度は3位 → 2位に上昇。
            </div>
          </div>
        </div>

        <div className="tc-card" style={{ padding: 22, marginBottom: 16 }}>
          <SectionHead num="04" title="5月の重点施策" sub="今月の数字と低評価要因を踏まえた、次月のプランです。" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 16 }}>
            {[
              { t: "初回クーポン訴求",   d: "新規顧客向けGoogle投稿を週1回。客単価維持しつつ予約数+10%を目指します。", impact: "予約 +10%" },
              { t: "スタイリスト紹介",   d: "Instagramで月4本のスタイリスト紹介投稿を再開。指名率の改善を見込みます。", impact: "指名率 +5pt" },
              { t: "雨の日キャンペーン", d: "梅雨時期の閑散時間帯に合わせ、当日予約20%OFFをLINEで案内します。",       impact: "閑散時間の埋まり" },
            ].map((p, i) => (
              <div key={i} style={{ padding: 16, borderRadius: 12, background: "var(--p-50)", border: "1px solid var(--p-100)" }}>
                <div style={{ fontSize: 11, color: "var(--p-700)", fontWeight: 700, letterSpacing: ".06em", marginBottom: 6 }}>施策 {i + 1}</div>
                <div style={{ fontSize: 14.5, fontWeight: 700 }}>{p.t}</div>
                <p style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.7, marginTop: 6 }}>{p.d}</p>
                <div style={{ marginTop: 8, fontSize: 11, color: "var(--p-700)", fontWeight: 700 }}>効果見込み：{p.impact}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", padding: "8px 0 0", fontSize: 11.5, color: "var(--muted)" }}>
          数字はGoogleビジネスプロフィール・運用ログより集計 / レポート作成: デジタル店長 運用チーム
        </div>
      </div>
    </>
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

function BigKpi({ label, value, delta, deltaTone = "ok", unit, spark }) {
  return (
    <div style={{ padding: 14, borderRadius: 10, background: "var(--surface-2)", border: "1px solid var(--line)" }}>
      <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 600 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 4 }}>
        <span className="tc-num" style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.02em" }}>{value}</span>
        {unit && <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>{unit}</span>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: deltaTone === "ok" ? "var(--p-600)" : "var(--muted)" }}>
          {deltaTone === "ok" ? "▲" : "—"} {delta}
        </span>
        <span style={{ fontSize: 10.5, color: "var(--muted)" }}>vs 前月</span>
        {spark && <span style={{ marginLeft: "auto" }}><Spark data={spark} w={56} h={20} /></span>}
      </div>
    </div>
  );
}
