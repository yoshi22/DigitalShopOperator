export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { db } from "../../../../../lib/db/index";
import { users, verificationTokens, memberships } from "../../../../../lib/db/schema";
import { eq, and, gt } from "drizzle-orm";
import { signAccessToken, signRefreshToken } from "../../../../../lib/auth/mobile-jwt";
import { toAppRole, type MobileTokenPayload } from "../../../../../lib/domain/types";

export async function POST(req: Request) {
  let token, email;
  try {
    ({ token, email } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!token || !email) {
    return NextResponse.json({ error: "token と email は必須です" }, { status: 400 });
  }

  // Validate token
  const record = await db.query.verificationTokens.findFirst({
    where: and(
      eq(verificationTokens.identifier, email),
      eq(verificationTokens.token, token),
      gt(verificationTokens.expires, new Date()),
    ),
  });

  if (!record) {
    return NextResponse.json({ error: "無効または期限切れのトークンです" }, { status: 401 });
  }

  // Delete used token
  await db.delete(verificationTokens).where(eq(verificationTokens.identifier, email));

  // Find user
  const user = await db.query.users.findFirst({ where: eq(users.email, email) });
  if (!user) {
    return NextResponse.json({ error: "ユーザーが見つかりません" }, { status: 404 });
  }

  // Find membership
  const membership = await db.query.memberships.findFirst({
    where: eq(memberships.userId, user.id),
  });

  const tokenPayload: MobileTokenPayload = {
    userId:  user.id,
    email:   user.email,
    name:    user.name,
    role:    toAppRole(membership?.role),
    orgId:   membership?.orgId ?? null,
    storeId: membership?.storeId ?? null,
  };

  const [accessToken, refreshToken] = await Promise.all([
    signAccessToken(tokenPayload),
    signRefreshToken(tokenPayload),
  ]);

  return NextResponse.json({
    accessToken,
    refreshToken,
    user: tokenPayload,
  });
}

// Support web fallback: GET with query params
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  const email = searchParams.get("email");
  if (!token || !email) {
    return NextResponse.redirect(new URL("/login?error=missing", req.url));
  }
  // Validate and redirect to deep link
  const record = await db.query.verificationTokens.findFirst({
    where: and(
      eq(verificationTokens.identifier, email),
      eq(verificationTokens.token, token),
      gt(verificationTokens.expires, new Date()),
    ),
  });
  if (!record) {
    return NextResponse.redirect(new URL("/login?error=expired", req.url));
  }
  const deepLink = `dso://auth/callback?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
  return NextResponse.redirect(deepLink);
}
