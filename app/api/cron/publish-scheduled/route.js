// Vercel Cron: runs every 15 minutes — */15 * * * *
// Publishes owner-approved posts and replies that are past their scheduled time
import { NextResponse } from "next/server";
import { db } from "../../../../lib/db/index.js";
import { posts, reviewReplies, stores, reviews, auditLogs } from "../../../../lib/db/schema.js";
import { eq, and, lte, isNull, isNotNull } from "drizzle-orm";
import { createLocalPost, replyToReview, refreshAccessToken } from "../../../../lib/integrations/google-business.js";

export async function GET(req) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const results = { posts: [], replies: [] };

  // Publish approved Google posts past scheduled time
  const pendingPosts = await db.query.posts.findMany({
    where: and(
      eq(posts.state, "owner_approved"),
      eq(posts.channel, "google"),
      lte(posts.scheduledAt, now),
    ),
    with: { store: true },
  });

  for (const post of pendingPosts) {
    const store = post.store;
    if (!store.gbpLocationId || !store.gbpAccessToken) continue;
    try {
      await createLocalPost(store.gbpAccessToken, store.gbpAccountId, store.gbpLocationId, { body: post.body });
      await db.update(posts).set({ state: "published", publishedAt: now }).where(eq(posts.id, post.id));
      results.posts.push({ id: post.id, status: "published" });
    } catch (err) {
      results.posts.push({ id: post.id, error: err.message });
    }
  }

  // Publish approved review replies
  const pendingReplies = await db.query.reviewReplies.findMany({
    where: eq(reviewReplies.state, "owner_approved"),
    with: { review: { with: { store: true } } },
  });

  for (const reply of pendingReplies) {
    const store = reply.review?.store;
    if (!store?.gbpLocationId || !store?.gbpAccessToken) continue;
    try {
      await replyToReview(
        store.gbpAccessToken, store.gbpAccountId, store.gbpLocationId,
        reply.review.externalId, reply.body
      );
      await db.update(reviewReplies).set({ state: "published", publishedAt: now }).where(eq(reviewReplies.id, reply.id));
      results.replies.push({ id: reply.id, status: "published" });
    } catch (err) {
      results.replies.push({ id: reply.id, error: err.message });
    }
  }

  return NextResponse.json({ ok: true, ...results });
}
