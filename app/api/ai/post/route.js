export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { auth } from "../../../../lib/auth.js";
import { db } from "../../../../lib/db/index.js";
import { stores, posts, aiDrafts, storeSettings, auditLogs, industryTemplates } from "../../../../lib/db/schema.js";
import { eq } from "drizzle-orm";
import { generate } from "../../../../lib/ai/gateway.js";
import { buildPostPrompt } from "../../../../lib/ai/prompts.js";
import { checkRisks } from "../../../../lib/ai/risk-check.js";

export async function POST(req) {
  const session = await auth();
  if (!session || session.user.role !== "operator") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { storeId, channel, theme } = await req.json();
  if (!storeId || !channel || !theme) {
    return NextResponse.json({ error: "storeId, channel, theme required" }, { status: 400 });
  }

  const store = await db.query.stores.findFirst({
    where: eq(stores.id, storeId),
    with: { settings: true },
  });

  if (!store) return NextResponse.json({ error: "Store not found" }, { status: 404 });
  if (store.orgId !== session.user.orgId) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const ngWords = store.settings?.ngWords ?? [];
  const template = store.templateId
    ? await db.query.industryTemplates.findFirst({ where: eq(industryTemplates.id, store.templateId) })
    : null;
  const industryCareful = template?.defaultCarefulWords ?? [];

  const prompt = buildPostPrompt({
    storeName:       store.name,
    industry:        store.industry,
    channel,
    theme,
    ngWords,
    industryCareful,
  });

  const { text: outputText, usage, model } = await generate(prompt, { maxTokens: 600 });
  const riskCheck = checkRisks(outputText, ngWords);

  const [draft] = await db.insert(aiDrafts).values({
    storeId,
    targetType:    "post",
    promptVersion: "v1",
    model,
    inputPayload:  { storeId, channel, theme, ngWords },
    outputText,
    riskCheck,
    tokensUsed:    usage?.totalTokens ?? null,
  }).returning();

  const [post] = await db.insert(posts).values({
    storeId,
    channel,
    body:      outputText,
    state:     "ai_generated",
    riskFlags: riskCheck,
    aiDraftId: draft.id,
    createdBy: session.user.id,
  }).returning();

  await db.insert(auditLogs).values({
    orgId:      session.user.orgId,
    actorId:    session.user.id,
    action:     "post.ai_generated",
    targetType: "post",
    targetId:   post.id,
    payload:    { channel, riskCheck, tokensUsed: usage?.totalTokens },
  });

  return NextResponse.json({ post, riskCheck, draft });
}
