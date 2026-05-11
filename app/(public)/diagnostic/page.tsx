// @ts-nocheck
export const metadata = { title: "無料診断 — デジタル店長" };

export default function DiagnosticPage() {
  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "64px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <span className="tc-badge tc-badge-ok" style={{ marginBottom: 12 }}>無料・30分</span>
        <h1 style={{ fontSize: 32, margin: "10px 0 14px", letterSpacing: "-.01em" }}>無料 店舗診断を受ける</h1>
        <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.85, maxWidth: 480, margin: "0 auto" }}>
          Googleマップ・口コミ・投稿状況をスコア化し、改善優先度と施策をお届けします。
        </p>
      </div>

      <div className="tc-card" style={{ padding: 32 }}>
        <form action="/thanks" method="get">
          <input type="hidden" name="from" value="diagnostic" />

          <div style={{ display: "grid", gap: 18 }}>
            <Field label="店舗名 *" name="store" placeholder="例：Salon Lumo 表参道" required />
            <Field label="業種 *" name="industry" placeholder="例：美容室、ネイルサロン、カフェ" required />
            <Field label="担当者名 *" name="name" placeholder="例：山田 花子" required />
            <Field label="メールアドレス *" name="email" type="email" placeholder="例：info@salon-lumo.jp" required />
            <Field label="電話番号" name="tel" type="tel" placeholder="例：03-1234-5678" />
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", display: "block", marginBottom: 6 }}>
                ご状況・ご質問
              </label>
              <textarea name="body" placeholder="現在困っていること、気になっていることなど" style={{
                width: "100%", minHeight: 100, padding: 12, fontSize: 13.5,
                border: "1px solid var(--line-2)", borderRadius: 10,
                fontFamily: "var(--font-jp)", outline: "none", resize: "vertical",
                background: "var(--surface)",
              }} />
            </div>
          </div>

          <button type="submit" className="tc-btn tc-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 24, padding: "14px 24px", fontSize: 15 }}>
            診断を申し込む（無料）
          </button>
          <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "var(--muted)" }}>
            送信後、担当者より1営業日以内にご連絡します
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", placeholder, required }) {
  return (
    <div>
      <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", display: "block", marginBottom: 6 }}>{label}</label>
      <input name={name} type={type} placeholder={placeholder} required={required} style={{
        width: "100%", padding: "10px 12px", fontSize: 13.5,
        border: "1px solid var(--line-2)", borderRadius: 10,
        fontFamily: "var(--font-jp)", outline: "none", background: "var(--surface)",
        boxSizing: "border-box",
      }} />
    </div>
  );
}
