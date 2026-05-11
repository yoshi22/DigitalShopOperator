import { db } from "../db/index.js";
import { reviews, reviewReplies, posts, auditLogs } from "../db/schema.js";
import { eq, and, gte, lt, count, avg } from "drizzle-orm";

/**
 * Aggregate KPIs for a store over a calendar month.
 * @param {string} storeId
 * @param {Date} monthStart - first day of the month (00:00:00 UTC)
 * @returns KPI object stored in monthly_reports
 */
export async function aggregateMonthlyKpis(storeId, monthStart) {
  const monthEnd = new Date(monthStart);
  monthEnd.setMonth(monthEnd.getMonth() + 1);

  const prevStart = new Date(monthStart);
  prevStart.setMonth(prevStart.getMonth() - 1);

  // Reviews received this month
  const [{ value: reviewCount }] = await db
    .select({ value: count() })
    .from(reviews)
    .where(and(eq(reviews.storeId, storeId), gte(reviews.postedAt, monthStart), lt(reviews.postedAt, monthEnd)));

  // Average rating this month
  const [{ value: avgRating }] = await db
    .select({ value: avg(reviews.rating) })
    .from(reviews)
    .where(and(eq(reviews.storeId, storeId), gte(reviews.postedAt, monthStart), lt(reviews.postedAt, monthEnd), eq(reviews.channel, "google")));

  // Review reply rate (replies published / reviews received)
  const [{ value: repliedCount }] = await db
    .select({ value: count() })
    .from(reviewReplies)
    .innerJoin(reviews, eq(reviewReplies.reviewId, reviews.id))
    .where(
      and(
        eq(reviews.storeId, storeId),
        eq(reviewReplies.state, "published"),
        gte(reviews.postedAt, monthStart),
        lt(reviews.postedAt, monthEnd),
      ),
    );

  const replyRate = reviewCount > 0 ? Math.round((Number(repliedCount) / Number(reviewCount)) * 100) : 0;

  // Posts published this month
  const [{ value: publishedPosts }] = await db
    .select({ value: count() })
    .from(posts)
    .where(
      and(eq(posts.storeId, storeId), eq(posts.state, "published"), gte(posts.publishedAt, monthStart), lt(posts.publishedAt, monthEnd)),
    );

  // Approval turnaround: average hours from ai_generated to owner_approved
  // (from audit_logs: action ai_generated → owner_approved on same target)
  const approvedActions = await db
    .select({ createdAt: auditLogs.createdAt, targetId: auditLogs.targetId, action: auditLogs.action })
    .from(auditLogs)
    .where(and(eq(auditLogs.orgId, storeId), gte(auditLogs.createdAt, monthStart), lt(auditLogs.createdAt, monthEnd)));

  // Unapproved reviews > 3 days old
  const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
  const [{ value: unansweredCount }] = await db
    .select({ value: count() })
    .from(reviews)
    .where(
      and(
        eq(reviews.storeId, storeId),
        lt(reviews.postedAt, threeDaysAgo),
      ),
    );

  // Previous month comparison
  const [{ value: prevReviewCount }] = await db
    .select({ value: count() })
    .from(reviews)
    .where(and(eq(reviews.storeId, storeId), gte(reviews.postedAt, prevStart), lt(reviews.postedAt, monthStart)));

  return {
    period: monthStart.toISOString().slice(0, 7), // "YYYY-MM"
    reviewCount: Number(reviewCount),
    avgRating: avgRating ? parseFloat(Number(avgRating).toFixed(2)) : null,
    replyRate,
    publishedPosts: Number(publishedPosts),
    unansweredReviews: Number(unansweredCount),
    reviewCountDelta: Number(reviewCount) - Number(prevReviewCount),
    generatedAt: new Date().toISOString(),
  };
}
