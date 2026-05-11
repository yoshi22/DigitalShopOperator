// @ts-nocheck
import Link from "next/link";
import { I } from "../../_components/icons";

export const metadata = { title: "対象業種 — デジタル店長" };

const GROUPS = [
  {
    priority: "第一優先", label: "ok",
    title: "美容・ウェルネス系",
    desc: "口コミ返信・投稿・予約導線の三本柱を中心に運用します。技術と接客を軸にしたブランディングが得意です。",
    items: ["美容室","ネイル / アイラッシュ","エステ / リラクゼーション","整体 / マッサージ","パーソナルジム","トリミングサロン"],
  },
  {
    priority: "第二優先", label: "mute",
    title: "観光・インバウンド系",
    desc: "多言語対応と経路検索最適化を重点施策として、観光客・インバウンド集客を強化します。",
    items: ["観光地飲食店","カフェ / ベーカリー","土産物店","着物レンタル","体験型店舗"],
  },
];

export default function IndustriesPage() {
  return (
    <div style={{ padding: "64px 40px" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 12, color: "var(--p-600)", fontWeight: 700, letterSpacing: ".08em", marginBottom: 8 }}>対象業種</div>
        <h1 style={{ fontSize: 36, margin: "0 0 14px", letterSpacing: "-.01em" }}>業種ごとに、最適化されたテンプレートで。</h1>
        <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.85, maxWidth: 600, margin: "0 auto" }}>
          各業種の特性に合わせた運用テンプレートを用意。導入初日から最適化された運用を開始できます。
        </p>
      </div>

      <div style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gap: 20, marginBottom: 56 }}>
        {GROUPS.map(g => (
          <div key={g.title} className="tc-card" style={{ padding: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span className={`tc-badge tc-badge-${g.label}`}>{g.priority}</span>
              <h2 style={{ fontSize: 22, margin: 0 }}>{g.title}</h2>
            </div>
            <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.75, marginBottom: 18 }}>{g.desc}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {g.items.map(it => (
                <span key={it} style={{ padding: "8px 16px", background: "var(--bg-soft)", border: "1px solid var(--line)", borderRadius: 999, fontSize: 13.5, color: "var(--ink-2)", fontWeight: 500 }}>{it}</span>
              ))}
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
