import Link from "next/link";

export default function PublicHeader() {
  return (
    <header style={{
      height: 64, padding: "0 40px",
      display: "flex", alignItems: "center", gap: 28,
      borderBottom: "1px solid var(--line)",
      background: "rgba(255,255,255,.85)", backdropFilter: "blur(8px)",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <Link href="/" className="tc-logo" style={{ fontSize: 16, textDecoration: "none" }}>
        <span className="tc-logo-mark"></span>
        <span>デジタル店長<span style={{ color: "var(--muted)", fontWeight: 500, fontSize: 13, marginLeft: 4 }}>Tencho</span></span>
      </Link>
      <nav style={{ display: "flex", gap: 22, marginLeft: 24, fontSize: 13.5, color: "var(--ink-2)" }}>
        <Link href="/features" style={{ textDecoration: "none", color: "inherit" }}>サービス</Link>
        <Link href="/#how" style={{ textDecoration: "none", color: "inherit" }}>導入の流れ</Link>
        <Link href="/pricing" style={{ textDecoration: "none", color: "inherit" }}>料金</Link>
        <Link href="/diagnostic/sample" style={{ textDecoration: "none", color: "inherit" }}>サンプルレポート</Link>
      </nav>
      <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
        <Link href="/login" className="tc-btn tc-btn-ghost tc-btn-sm">ログイン</Link>
        <Link href="/contact" className="tc-btn tc-btn-secondary tc-btn-sm">資料請求</Link>
        <Link href="/diagnostic" className="tc-btn tc-btn-primary tc-btn-sm">無料診断を受ける</Link>
      </div>
    </header>
  );
}
