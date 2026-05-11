export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { authenticateRequest } from "../../../lib/auth/api-auth.js";
import { db } from "../../../lib/db/index.js";
import { stores, memberships } from "../../../lib/db/schema.js";
import { eq } from "drizzle-orm";

export async function GET(req) {
  const session = await authenticateRequest(req);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { user } = session;

  // Fetch stores for this org
  const orgStores = user.orgId
    ? await db.query.stores.findMany({ where: eq(stores.orgId, user.orgId) })
    : [];

  return NextResponse.json({
    id:      user.id,
    email:   user.email,
    name:    user.name,
    role:    user.role,
    orgId:   user.orgId,
    storeId: user.storeId,
    stores:  orgStores.map(s => ({ id: s.id, name: s.name, industry: s.industry })),
  });
}
