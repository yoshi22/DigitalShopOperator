export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { auth } from "../../../../../lib/auth.js";
import { buildAuthUrl } from "../../../../../lib/integrations/google-business.js";

export async function GET(req) {
  const session = await auth();
  if (!session || session.user.role !== "operator") {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const { searchParams } = new URL(req.url);
  const storeId = searchParams.get("storeId");
  if (!storeId) return NextResponse.json({ error: "storeId required" }, { status: 400 });

  const authUrl = buildAuthUrl(storeId);
  return NextResponse.redirect(authUrl);
}
