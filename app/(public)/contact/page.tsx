// @ts-nocheck
export const metadata = { title: "お問い合わせ — デジタル店長" };

export default function ContactPage() {
  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "64px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h1 style={{ fontSize: 32, margin: "0 0 14px", letterSpacing: "-.01em" }}>お問い合わせ</h1>
        <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.85 }}>
          サービスについてのご質問、料金相談、資料請求はこちらから。
        </p>
      </div>

      <div className="tc-card" style={{ padding: 32 }}>
        <form action="/thanks" method="get">
          <input type="hidden" name="from" value="contact" />

          <div style={{ display: "grid", gap: 18 }}>
            <Field label="お名前 *" name="name" placeholder="例：山田 花子" required />
            <Field label="会社名 / 店舗名" name="company" placeholder="例：Salon Lumo 表参道" />
            <Field label="メールアドレス *" name="email" type="email" placeholder="例：info@salon-lumo.jp" required />
            <Field label="電話番号" name="tel" type="tel" placeholder="例：03-1234-5678" />
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", display: "block", marginBottom: 6 }}>
                お問い合わせ内容 *
              </label>
              <textarea name="body" required placeholder="ご質問・ご要望をご記入ください" style={{
                width: "100%", minHeight: 140, padding: 12, fontSize: 13.5,
                border: "1px solid var(--line-2)", borderRadius: 10,
                fontFamily: "var(--font-jp)", outline: "none", resize: "vertical",
                background: "var(--surface)",
              }} />
            </div>
          </div>

          <button type="submit" className="tc-btn tc-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 24, padding: "14px 24px", fontSize: 15 }}>
            送信する
          </button>
          <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "var(--muted)" }}>
            1営業日以内にご返信いたします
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
