// @ts-nocheck
import Link from "next/link";
import { cloneElement } from "react";
import { I } from "../../_components/icons";

export const metadata = { title: "サービス機能 — デジタル店長" };

const FEATURES = [
  { icon: I.google,  title: "Googleマップ整備",   desc: "営業時間・写真・カテゴリ・属性を週次で整備。情報の正確性を維持し、マップ露出を最大化します。" },
  { icon: I.chat,    title: "口コミ返信",          desc: "AI下書き → 人間チェック → 24時間以内返信。低評価にも丁寧に対応し、返信率90%以上を維持します。" },
  { icon: I.cal,     title: "投稿運用",            desc: "Google投稿・Instagram・LINE配信を月12〜30本。季節やイベントに合わせた内容で継続発信します。" },
  { icon: I.layers,  title: "メニュー・写真整備",  desc: "季節メニューや料金改定を各プラットフォームに反映。多言語化（英・中・韓）にも対応します。" },
  { icon: I.chart,   title: "競合分析",            desc: "近隣3店舗の投稿頻度・口コミ動向・評価を月次比較。差別化ポイントと改善余地を可視化します。" },
  { icon: I.doc,     title: "月次レポート",         desc: "閲覧・経路検索・電話・予約を一枚で。実施施策と数字の変化、次月の改善提案まで含みます。" },
  { icon: I.globe,   title: "多言語対応",          desc: "英・中・韓のメニュー、観光客向け案内文を整備。インバウンド集客の土台を作ります。" },
  { icon: I.warn,    title: "リスク監視",          desc: "誤情報・低評価集中・営業時間ミスを早期検知。問題が大きくなる前にアラートでお知らせします。" },
];

export default function FeaturesPage() {
  return (
    <div style={{ padding: "64px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>提供機能</div>
        <h1 style={{ fontSize: 36, margin: "0 0 14px", letterSpacing: "-.01em" }}>店舗のオンライン運用を、まるごと一本化。</h1>
        <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.85, maxWidth: 600, margin: "0 auto" }}>
          口コミ返信から投稿、競合分析、月次レポートまで。AIと人間の目で、毎月継続して運用します。
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, maxWidth: 1080, margin: "0 auto 64px" }}>
        {FEATURES.map((f, i) => (
          <div key={i} className="tc-card" style={{ padding: 28, display: "flex", gap: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--p-50)", color: "var(--p-600)", display: "grid", placeItems: "center", flex: "0 0 auto" }}>
              {cloneElement(f.icon, { size: 22 })}
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.75 }}>{f.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center" }}>
        <Link href="/diagnostic" className="tc-btn tc-btn-primary" style={{ padding: "14px 28px", fontSize: 15 }}>
          無料診断を受ける {I.arrowR}
        </Link>
      </div>
    </div>
  );
}
