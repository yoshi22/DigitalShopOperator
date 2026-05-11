export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { auth } from "../../../../lib/auth.js";
import { db } from "../../../../lib/db/index.js";
import { reviews, reviewReplies, aiDrafts, storeSettings, auditLogs } from "../../../../lib/db/schema.js";
import { eq, and } from "drizzle-orm";
import { generate } from "../../../../lib/ai/gateway.js";
import { buildReplyPrompt } from "../../../../lib/ai/prompts.js";
import { checkRisks } from "../../../../lib/ai/risk-check.js";

export async function POST(req) {
  const session = await auth();
  if (!session || session.user.role !== "operator") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { reviewId } = await req.json();
  if (!reviewId) return NextResponse.json({ error: "reviewId required" }, { status: 400 });

  // Load review + store info
  const review = await db.query.reviews.findFirst({
    where: eq(reviews.id, reviewId),
    with: { store: { with: { settings: true } } },
  });

  if (!review) return NextResponse.json({ error: "Review not found" }, { status: 404 });

  // Verify user's org has access to this store
  if (review.store.orgId !== session.user.orgId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const store = review.store;
  const ngWords = review.store.settings?.ngWords ?? [];
  const template = store.templateId
    ? await db.query.industryTemplates.findFirst({ where: (t) => eq(t.id, store.templateId) })
    : null;
  const industryCareful = template?.defaultCarefulWords ?? [];

  // Build prompt + generate
  const prompt = buildReplyPrompt({
    storeName:       store.name,
    industry:        store.industry,
    reviewBody:      review.body,
    rating:          review.rating,
    ngWords,
    industryCareful,
  });

  const { text: outputText, usage, model } = await generate(prompt, { maxTokens: 400 });

  // Risk check
  const riskCheck = checkRisks(outputText, ngWords);

  // Save ai_draft
  const [draft] = await db.insert(aiDrafts).values({
    storeId:       store.id,
    targetType:    "reply",
    promptVersion: "v1",
    model,
    inputPayload:  { reviewId, reviewBody: review.body, rating: review.rating, ngWords, industryCareful },
    outputText,
    riskCheck,
    tokensUsed:    usage?.totalTokens ?? null,
  }).returning();

  // Upsert review_reply in 'ai_generated' state
  const existing = await db.query.reviewReplies.findFirst({
    where: and(eq(reviewReplies.reviewId, reviewId)),
  });

  let reply;
  if (existing) {
    [reply] = await db.update(reviewReplies)
      .set({ body: outputText, state: "ai_generated", aiDraftId: draft.id, updatedAt: new Date() })
      .where(eq(reviewReplies.id, existing.id))
      .returning();
  } else {
    [reply] = await db.insert(reviewReplies).values({
      reviewId,
      body:      outputText,
      state:     "ai_generated",
      aiDraftId: draft.id,
    }).returning();
  }

  // Audit log
  await db.insert(auditLogs).values({
    orgId:      session.user.orgId,
    actorId:    session.user.id,
    action:     "review.reply.ai_generated",
    targetType: "review_reply",
    targetId:   reply.id,
    payload:    { riskCheck, tokensUsed: usage?.totalTokens },
  });

  return NextResponse.json({ reply, riskCheck, draft });
}
