export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { db } from "../../../../../lib/db/index.js";
import { users, verificationTokens } from "../../../../../lib/db/schema.js";
import { eq } from "drizzle-orm";

const TOKEN_TTL_MINUTES = 15;

export async function POST(req) {
  let email;
  try {
    ({ email } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Find or auto-create user (owner might log in before operator creates their account)
  let user = await db.query.users.findFirst({ where: eq(users.email, email) });
  if (!user) {
    // Unknown email — don't leak existence, return same response
    return NextResponse.json({ ok: true, message: "メールを送信しました（登録済みの場合）" });
  }

  // Generate one-time token
  const token = crypto.randomUUID();
  const expires = new Date(Date.now() + TOKEN_TTL_MINUTES * 60 * 1000);

  // Upsert verification token (same email can request again)
  await db.delete(verificationTokens).where(eq(verificationTokens.identifier, email)).catch(() => {});
  await db.insert(verificationTokens).values({
    identifier: email,
    token,
    expires,
  });

  // Build deep-link URL: dso://auth/callback?token=<token>&email=<email>
  const deepLink = `dso://auth/callback?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
  const webFallback = `${process.env.NEXTAUTH_URL ?? "https://dso.example.jp"}/api/auth/mobile/verify?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;

  // Send via Resend
  const from = process.env.AUTH_EMAIL_FROM ?? "noreply@digitalshopoperator.jp";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.AUTH_RESEND_KEY}`,
    },
    body: JSON.stringify({
      from,
      to: email,
      subject: "【店舗デジタル店長】ログインリンク",
      html: `
        <p>以下のボタンをタップしてアプリにログインしてください。</p>
        <p style="margin:24px 0">
          <a href="${deepLink}" style="background:#2C6B49;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold">
            アプリでログイン
          </a>
        </p>
        <p style="font-size:12px;color:#666">
          アプリが開かない場合は<a href="${webFallback}">こちら</a>。<br>
          このリンクは ${TOKEN_TTL_MINUTES} 分間有効です。
        </p>
      `,
    }),
  });

  if (!res.ok) {
    console.error("Resend error:", await res.text());
    return NextResponse.json({ error: "メール送信に失敗しました" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, message: "メールを送信しました" });
}
