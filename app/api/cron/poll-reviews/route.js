// Vercel Cron: runs every hour — 0 * * * *
// Fetches new reviews from Google Business Profile for all connected stores
import { NextResponse } from "next/server";
import { db } from "../../../../lib/db/index.js";
import { stores, reviews, auditLogs } from "../../../../lib/db/schema.js";
import { isNotNull, eq } from "drizzle-orm";
import { listReviews, refreshAccessToken } from "../../../../lib/integrations/google-business.js";

export async function GET(req) {
  // Verify cron authorization header (Vercel sets this automatically)
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const connectedStores = await db.query.stores.findMany({
    where: isNotNull(stores.gbpLocationId),
  });

  const results = [];

  for (const store of connectedStores) {
    try {
      let accessToken = store.gbpAccessToken;

      // Refresh token if expired
      if (store.gbpTokenExpiresAt && new Date(store.gbpTokenExpiresAt) < new Date()) {
        const refreshed = await refreshAccessToken(store.gbpRefreshToken);
        accessToken = refreshed.access_token;
        const expiresAt = new Date(Date.now() + (refreshed.expires_in ?? 3600) * 1000);
        await db.update(stores).set({
          gbpAccessToken:    accessToken,
          gbpTokenExpiresAt: expiresAt,
        }).where(eq(stores.id, store.id));
      }

      const data = await listReviews(accessToken, store.gbpAccountId, store.gbpLocationId);
      const newReviews = data.reviews ?? [];
      let insertedCount = 0;

      for (const r of newReviews) {
        const externalId = r.reviewId;
        try {
          await db.insert(reviews).values({
            storeId:    store.id,
            channel:    "google",
            externalId,
            rating:     r.starRating ? { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 }[r.starRating] : null,
            authorName: r.reviewer?.displayName ?? null,
            body:       r.comment ?? null,
            postedAt:   r.createTime ? new Date(r.createTime) : null,
          }).onConflictDoNothing();
          insertedCount++;
        } catch {
          // skip duplicate
        }
      }

      results.push({ storeId: store.id, inserted: insertedCount });
    } catch (err) {
      results.push({ storeId: store.id, error: err.message });
    }
  }

  return NextResponse.json({ ok: true, results });
}
