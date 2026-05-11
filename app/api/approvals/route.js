export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { authenticateRequest } from "../../../lib/auth/api-auth.js";
import { db } from "../../../lib/db/index.js";
import { reviewReplies, posts, approvals, auditLogs } from "../../../lib/db/schema.js";
import { eq } from "drizzle-orm";

// Valid state transitions per role
const TRANSITIONS = {
  operator: {
    // operator reviews AI draft → marks as reviewed
    ai_generated:      "operator_reviewed",
  },
  owner: {
    // owner sees operator-reviewed items → approves or rejects
    operator_reviewed: { approve: "owner_approved", revise: "ai_generated" },
    // owner can also directly approve operator's own-reviewed items
  },
};

export async function POST(req) {
  const session = await authenticateRequest(req);
  if (!session || !session.user.role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { targetType, targetId, action, comment } = await req.json();
  if (!targetType || !targetId || !action) {
    return NextResponse.json({ error: "targetType, targetId, action required" }, { status: 400 });
  }

  const role = session.user.role;

  // Load the target item
  let item;
  if (targetType === "reply") {
    item = await db.query.reviewReplies.findFirst({ where: eq(reviewReplies.id, targetId) });
  } else if (targetType === "post") {
    item = await db.query.posts.findFirst({ where: eq(posts.id, targetId) });
  }

  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Determine new state
  let newState;
  if (role === "operator" && action === "approve") {
    // Operator marks as reviewed
    if (item.state !== "ai_generated") {
      return NextResponse.json({ error: `Cannot transition from ${item.state} as operator` }, { status: 400 });
    }
    newState = "operator_reviewed";
  } else if (role === "owner" && action === "approve") {
    if (item.state !== "operator_reviewed") {
      return NextResponse.json({ error: `Cannot approve from ${item.state}` }, { status: 400 });
    }
    newState = "owner_approved";
  } else if (action === "revise") {
    // Either role can request revision → goes back to ai_generated
    newState = "ai_generated";
  } else if (action === "reject") {
    newState = "rejected";
  } else {
    return NextResponse.json({ error: "Invalid action/role combination" }, { status: 400 });
  }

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
