export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { authenticateRequest } from "../../../lib/auth/api-auth.js";
import { db } from "../../../lib/db/index.js";
import { reviews, reviewReplies, memberships, stores } from "../../../lib/db/schema.js";
import { eq, and, desc, inArray } from "drizzle-orm";

export async function GET(req) {
  const session = await authenticateRequest(req);
  if (!session?.user?.orgId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const storeId = searchParams.get("storeId");
  const status  = searchParams.get("status"); // "pending" | "approved" | "all"

  // Get stores this operator can access
  const orgStores = await db.query.stores.findMany({
    where: eq(stores.orgId, session.user.orgId),
  });
  const storeIds = orgStores.map(s => s.id);

  if (storeIds.length === 0) {
    return NextResponse.json({ reviews: [] });
  }

  const targetIds = storeId ? [storeId] : storeIds;

  const rows = await db.query.reviews.findMany({
    where: inArray(reviews.storeId, targetIds),
    with: {
      replies: {
        orderBy: (r, { desc }) => [desc(r.createdAt)],
        limit: 1,
      },
    },
    orderBy: [desc(reviews.postedAt)],
    limit: 100,
  });

  const formatted = rows.map(r => {
    const latestReply = r.replies?.[0] ?? null;
    return {
      id:         r.id,
      storeId:    r.storeId,
      channel:    r.channel,
      externalId: r.externalId,
      rating:     r.rating,
      authorName: r.authorName,
      body:       r.body,
      postedAt:   r.postedAt,
      sentiment:  r.sentiment,
      categories: r.categories ?? [],
      reply: latestReply ? {
        id:    latestReply.id,
        body:  latestReply.body,
        state: latestReply.state,
      } : null,
    };
  });

  return NextResponse.json({ reviews: formatted });
}
