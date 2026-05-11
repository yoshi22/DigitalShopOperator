// @ts-nocheck
import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "var(--bg)", fontFamily: "var(--font-jp)", textAlign: "center", padding: 24 }}>
      <div>
        <div style={{ fontSize: 72, fontWeight: 800, color: "var(--p-500)", fontFamily: "var(--font-num)", lineHeight: 1 }}>404</div>
        <div style={{ fontSize: 20, fontWeight: 700, marginTop: 16 }}>ページが見つかりません</div>
        <div style={{ fontSize: 14, color: "var(--muted)", marginTop: 8, lineHeight: 1.7 }}>
          お探しのページは削除されたか、URLが変更された可能性があります。
        </div>
        <Link href="/" style={{
          display: "inline-flex", alignItems: "center", gap: 8, marginTop: 28,
          padding: "10px 24px", background: "var(--p-500)", color: "#fff",
          borderRadius: 8, fontWeight: 600, fontSize: 14, textDecoration: "none",
        }}>
          ホームに戻る
        </Link>
      </div>
    </div>
  );
}
