// @ts-nocheck
import Link from "next/link";
import { cloneElement } from "react";
import { I } from "../../_components/icons";

export const metadata = { title: "料金プラン — デジタル店長" };

export default function PricingPage() {
  return (
    <div style={{ padding: "64px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>料金プラン</div>
        <h1 style={{ fontSize: 36, margin: "0 0 12px", letterSpacing: "-.01em" }}>店舗の規模に合わせて、3プラン。</h1>
        <p style={{ fontSize: 14, color: "var(--ink-2)", margin: 0 }}>初期費用0円 / 1ヶ月毎更新 / 解約はマイページから</p>
      </div>

      <div style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        <PlanCard name="Light" price="29,800" desc="月12本までの投稿運用と、口コミ返信30件まで"
          feats={["Googleマップ整備","口コミ返信 月30件","Google投稿 月8本","月次レポート","オーナー承認アプリ"]} />
        <PlanCard name="Standard" price="58,000" desc="サロン1店舗の標準プラン。投稿24本まで"
          feats={["Light の全機能","口コミ返信 月60件","Google + Instagram + LINE 月24本","競合3店舗分析","業種テンプレート適用","多言語対応 (英語)"]} popular />
        <PlanCard name="Pro" price="98,000" desc="観光地・複数チャネル運用。投稿48本まで"
          feats={["Standard の全機能","口コミ返信 上限なし","投稿 月48本","多言語 英・中・韓","キャンペーンLP制作 1本/月","専属担当者"]} />
      </div>

      <div style={{ textAlign: "center", marginTop: 48 }}>
        <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 20 }}>複数店舗割引・コンサル付き上位プランもご用意しています。</p>
        <Link href="/contact" className="tc-btn tc-btn-secondary">プランについて相談する</Link>
      </div>
    </div>
  );
}

function PlanCard({ name, price, desc, feats, popular }) {
  return (
    <div style={{ background: "var(--surface)", borderRadius: 16, padding: 26, border: popular ? "1.5px solid var(--p-500)" : "1px solid var(--line)", boxShadow: popular ? "0 16px 40px rgba(45,122,85,.12)" : "var(--sh-1)", position: "relative" }}>
      {popular && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "var(--p-500)", color: "#fff", borderRadius: 999, padding: "4px 12px", fontSize: 11, fontWeight: 700 }}>人気プラン</div>}
      <div style={{ fontSize: 16, fontWeight: 700 }}>{name}</div>
      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, height: 36, lineHeight: 1.5 }}>{desc}</div>
      <div style={{ marginTop: 16, display: "flex", alignItems: "baseline", gap: 4 }}>
        <span style={{ fontSize: 13, color: "var(--muted)" }}>¥</span>
        <span className="tc-num" style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-.02em" }}>{price}</span>
        <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600 }}>/ 月（税抜）</span>
      </div>
      <Link href="/contact" className={`tc-btn ${popular ? "tc-btn-primary" : "tc-btn-secondary"}`} style={{ width: "100%", justifyContent: "center", marginTop: 18, display: "flex" }}>
        このプランで相談する
      </Link>
      <div style={{ marginTop: 18, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
        {feats.map(f => (
          <div key={f} style={{ display: "flex", gap: 8, fontSize: 13, color: "var(--ink-2)", padding: "5px 0" }}>
            <span style={{ color: "var(--p-500)", flex: "0 0 auto", marginTop: 2 }}>{cloneElement(I.check, { size: 14 })}</span>
            <span>{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
