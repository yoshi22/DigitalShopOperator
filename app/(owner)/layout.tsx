// @ts-nocheck
export default function OwnerLayout({ children }) {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-jp)" }}>
      {children}
    </div>
  );
}
