// @ts-nocheck
"use client";
import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await signIn("resend", { email, redirect: false });
      if (res?.error) {
        setStatus("error");
      } else {
        setStatus("sent");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "64px 24px" }}>
      <div style={{ width: "100%", maxWidth: 400 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <span className="tc-logo-mark" style={{ width: 40, height: 40, margin: "0 auto 16px", display: "grid", fontSize: 18 }}></span>
          <h1 style={{ fontSize: 24, margin: "0 0 8px", letterSpacing: "-.01em" }}>デジタル店長 ログイン</h1>
          <p style={{ fontSize: 13.5, color: "var(--muted)", margin: 0 }}>登録メールアドレスにログインリンクを送信します</p>
        </div>

        <div className="tc-card" style={{ padding: 28 }}>
          {status === "sent" ? (
            <div style={{ textAlign: "center", padding: "16px 0" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>📧</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>メールをご確認ください</div>
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>
                <b>{email}</b> 宛にログインリンクを送信しました。<br />
                リンクの有効期限は 10 分です。
              </div>
              <button onClick={() => setStatus("idle")} className="tc-btn tc-btn-ghost tc-btn-sm" style={{ marginTop: 20 }}>
                別のメールアドレスで試す
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "var(--muted)", display: "block", marginBottom: 6 }}>
                    メールアドレス
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="例：yamada@salon-lumo.jp"
                    style={{
                      width: "100%", padding: "10px 12px", fontSize: 13.5,
                      border: "1px solid var(--line-2)", borderRadius: 10,
                      fontFamily: "var(--font-jp)", outline: "none", background: "var(--surface)",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              {status === "error" && (
                <div style={{ marginTop: 10, padding: "8px 12px", background: "#FFEDEF", borderRadius: 8, fontSize: 12.5, color: "var(--risk)" }}>
                  送信に失敗しました。メールアドレスをご確認の上もう一度お試しください。
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="tc-btn tc-btn-primary"
                style={{ width: "100%", justifyContent: "center", marginTop: 20, padding: "12px 24px", fontSize: 14, opacity: status === "loading" ? 0.7 : 1 }}
              >
                {status === "loading" ? "送信中..." : "ログインリンクを送信"}
              </button>
            </form>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "var(--muted)" }}>
          アカウントをお持ちでない方は{" "}
          <Link href="/diagnostic" style={{ color: "var(--p-600)", fontWeight: 600, textDecoration: "none" }}>無料診断から</Link>
        </div>
      </div>
    </div>
  );
}
