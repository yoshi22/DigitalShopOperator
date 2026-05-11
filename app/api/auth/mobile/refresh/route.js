export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { verifyRefreshToken, signAccessToken } from "../../../../../lib/auth/mobile-jwt.js";

export async function POST(req) {
  let refreshToken;
  try {
    ({ refreshToken } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!refreshToken) {
    return NextResponse.json({ error: "refreshToken は必須です" }, { status: 400 });
  }

  const payload = await verifyRefreshToken(refreshToken);
  if (!payload) {
    return NextResponse.json({ error: "無効または期限切れのリフレッシュトークンです" }, { status: 401 });
  }

  const { type: _type, iat: _iat, exp: _exp, ...tokenPayload } = payload;
  const accessToken = await signAccessToken(tokenPayload);

  return NextResponse.json({ accessToken });
}
