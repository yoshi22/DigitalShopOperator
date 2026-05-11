export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { z } from "zod";
import { authenticateRequest } from "../../../lib/auth/api-auth";
import { db } from "../../../lib/db/index";
import { reviewReplies, posts, approvals, auditLogs } from "../../../lib/db/schema";
import { jsonError, parseJsonBody } from "../../../lib/api/http";
import { resolveApprovalTransition } from "../../../lib/domain/approvals";
import { toContentState } from "../../../lib/domain/types";
import { eq } from "drizzle-orm";

const approvalRequestSchema = z.object({
  targetType: z.enum(["reply", "post"]),
  targetId: z.string().min(1),
  action: z.enum(["approve", "revise", "reject"]),
  comment: z.string().optional().nullable(),
});

export async function POST(req: Request) {
  const session = await authenticateRequest(req);
  if (!session?.user?.id || !session.user.orgId || !session.user.role) {
    return jsonError("Unauthorized", 401);
  }

  const parsed = await parseJsonBody(req, approvalRequestSchema);
  if (parsed.response) return parsed.response;

  const { targetType, targetId, action, comment } = parsed.data;
  const role = session.user.role;

  // Load the target item
  let item: any;
  if (targetType === "reply") {
    item = await db.query.reviewReplies.findFirst({
      where: eq(reviewReplies.id, targetId),
      with: { review: { with: { store: true } } },
    });
  } else if (targetType === "post") {
    item = await db.query.posts.findFirst({
      where: eq(posts.id, targetId),
      with: { store: true },
    });
  }

  if (!item) return jsonError("Not found", 404);

  const targetOrgId = targetType === "reply" ? item.review?.store?.orgId : item.store?.orgId;
  if (targetOrgId !== session.user.orgId) {
    return jsonError("Forbidden", 403);
  }

  const currentState = toContentState(item.state);
  if (!currentState) return jsonError(`Unknown state: ${item.state}`, 400);

  const transition = resolveApprovalTransition(role, currentState, action);
  if (transition.ok === false) return jsonError(transition.error, 400);

  const newState = transition.state;

  // Update state
  const updatedFields = { state: newState, updatedAt: new Date() };
  if (targetType === "reply") {
    await db.update(reviewReplies).set(updatedFields).where(eq(reviewReplies.id, targetId));
  } else {
    await db.update(posts).set(updatedFields).where(eq(posts.id, targetId));
  }

  // Record approval
  await db.insert(approvals).values({
    targetType,
    targetId,
    action,
    actorId:   session.user.id,
    actorRole: role,
    comment:   comment ?? null,
  });

  // Audit log
  await db.insert(auditLogs).values({
    orgId:      session.user.orgId,
    actorId:    session.user.id,
    action:     `${targetType}.${action}`,
    targetType,
    targetId,
    payload:    { prevState: item.state, newState, comment },
  });

  return NextResponse.json({ success: true, newState });
}
