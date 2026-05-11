export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { authenticateRequest } from "../../../../lib/auth/api-auth";
import { db } from "../../../../lib/db/index";
import { posts, reviewReplies, stores } from "../../../../lib/db/schema";
import { hasRiskFlags, normalizeRiskFlags } from "../../../../lib/domain/risk";
import { eq, and, inArray } from "drizzle-orm";

export async function GET(req: Request) {
  const session = await authenticateRequest(req);
  if (!session?.user?.orgId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orgStores = await db.query.stores.findMany({
    where: eq(stores.orgId, session.user.orgId),
  });
  const storeIds = orgStores.map(s => s.id);
  const storeMap  = Object.fromEntries(orgStores.map(s => [s.id, s.name]));

  if (storeIds.length === 0) {
    return NextResponse.json({ items: [] });
  }

  // Posts awaiting operator review
  const pendingPosts = await db.query.posts.findMany({
    where: and(
      inArray(posts.storeId, storeIds),
      eq(posts.state, "ai_generated"),
    ),
    orderBy: (t, { desc }) => [desc(t.createdAt)],
  });

  // Reply drafts awaiting operator review
  const pendingReplies = await db.query.reviewReplies.findMany({
    where: eq(reviewReplies.state, "ai_generated"),
    with: { review: true },
    orderBy: (t, { desc }) => [desc(t.createdAt)],
  });
  const filteredReplies = pendingReplies.filter(
    r => r.review && storeIds.includes(r.review.storeId),
  );

  const postItems = pendingPosts.map(p => ({
    id:       p.id,
    type:     "post",
    storeId:  p.storeId,
    store:    storeMap[p.storeId] ?? "Unknown Store",
    channel:  p.channel,
    body:     p.body,
    risk:     hasRiskFlags(p.riskFlags),
    riskFlags: normalizeRiskFlags(p.riskFlags),
    createdAt: p.createdAt,
  }));

  const replyItems = filteredReplies.map(r => ({
    id:       r.id,
    type:     "reply",
    storeId:  r.review.storeId,
    store:    storeMap[r.review.storeId] ?? "Unknown Store",
    channel:  r.review.channel,
    body:     r.body,
    reviewBody: r.review.body,
    rating:   r.review.rating,
    authorName: r.review.authorName,
    risk:     hasRiskFlags(r.review.riskFlags),
    riskFlags: normalizeRiskFlags(r.review.riskFlags),
    createdAt: r.createdAt,
  }));

  const items = [...postItems, ...replyItems].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return NextResponse.json({ items });
}
