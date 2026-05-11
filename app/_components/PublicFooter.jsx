import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer style={{ padding: "32px 40px", borderTop: "1px solid var(--line)", color: "var(--muted)", fontSize: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" className="tc-logo" style={{ fontSize: 13, textDecoration: "none" }}>
          <span className="tc-logo-mark"></span>
          <span>デジタル店長</span>
        </Link>
        <div style={{ display: "flex", gap: 18 }}>
          <Link href="/contact" style={{ textDecoration: "none", color: "inherit" }}>会社概要</Link>
          <Link href="/contact" style={{ textDecoration: "none", color: "inherit" }}>プライバシー</Link>
          <Link href="/contact" style={{ textDecoration: "none", color: "inherit" }}>特商法</Link>
          <Link href="/contact" style={{ textDecoration: "none", color: "inherit" }}>お問い合わせ</Link>
        </div>
        <div>© 2026 Tencho.ai</div>
      </div>
    </footer>
  );
}
