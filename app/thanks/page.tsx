// @ts-nocheck
import Link from "next/link";
import { I } from "../_components/icons";

export const metadata = { title: "送信完了 — デジタル店長" };

const MESSAGES = {
  diagnostic: {
    title: "診断お申し込みありがとうございます",
    body: "内容を確認のうえ、担当者より1営業日以内にご連絡いたします。無料診断レポートのサンプルもぜひご覧ください。",
    cta: { label: "サンプルレポートを見る", href: "/diagnostic/sample" },
  },
  contact: {
    title: "お問い合わせありがとうございます",
    body: "内容を確認のうえ、担当者より1営業日以内にご返信いたします。",
    cta: { label: "トップページへ", href: "/" },
  },
  login: {
    title: "ログインしました",
    body: "運用ダッシュボードへ移動します。",
    cta: { label: "ダッシュボードへ", href: "/operator" },
  },
};

export default function ThanksPage({ searchParams }) {
  const from = searchParams?.from || "contact";
  const m = MESSAGES[from] || MESSAGES.contact;

  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "64px 24px" }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: "var(--p-50)", color: "var(--p-600)",
          display: "grid", placeItems: "center",
          margin: "0 auto 24px",
        }}>
          {I.check && <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5 11-11" /></svg>}
        </div>
        <h1 style={{ fontSize: 26, margin: "0 0 14px", letterSpacing: "-.01em" }}>{m.title}</h1>
        <p style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.85, marginBottom: 32 }}>{m.body}</p>
        <Link href={m.cta.href} className="tc-btn tc-btn-primary" style={{ padding: "13px 24px", fontSize: 14 }}>
          {m.cta.label} {I.arrowR}
        </Link>
      </div>
    </div>
  );
}
