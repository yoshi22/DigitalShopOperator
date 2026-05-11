export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { auth } from "../../../../../lib/auth.js";
import { db } from "../../../../../lib/db/index.js";
import { stores, auditLogs } from "../../../../../lib/db/schema.js";
import { eq } from "drizzle-orm";
import { exchangeCode, getAccounts } from "../../../../../lib/integrations/google-business.js";

export async function GET(req) {
  const session = await auth();
  if (!session || session.user.role !== "operator") {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const { searchParams } = new URL(req.url);
  const code    = searchParams.get("code");
  const storeId = searchParams.get("state"); // storeId was passed as state

  if (!code || !storeId) {
    return NextResponse.redirect(new URL("/operator/settings?error=google_auth", req.url));
  }

  try {
    const tokens = await exchangeCode(code);
    const expiresAt = new Date(Date.now() + (tokens.expires_in ?? 3600) * 1000);

    // Fetch accounts to get accountId
    const accountsData = await getAccounts(tokens.access_token);
    const accountId = accountsData.accounts?.[0]?.name?.replace("accounts/", "") ?? null;

    await db.update(stores).set({
      gbpAccessToken:    tokens.access_token,
      gbpRefreshToken:   tokens.refresh_token ?? null,
      gbpTokenExpiresAt: expiresAt,
      gbpAccountId:      accountId,
    }).where(eq(stores.id, storeId));

    await db.insert(auditLogs).values({
      orgId:      session.user.orgId,
      actorId:    session.user.id,
      action:     "store.connected_gbp",
      targetType: "store",
      targetId:   storeId,
      payload:    { accountId },
    });

    return NextResponse.redirect(new URL("/operator/settings?success=google_connected", req.url));
  } catch (err) {
    console.error("Google OAuth callback error:", err);
    return NextResponse.redirect(new URL("/operator/settings?error=google_auth_failed", req.url));
  }
}
