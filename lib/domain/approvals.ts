import type { AppRole, ApprovalAction, ContentState } from "./types";

type TransitionResult =
  | { ok: true; state: ContentState }
  | { ok: false; error: string };

export function resolveApprovalTransition(
  role: AppRole,
  currentState: ContentState,
  action: ApprovalAction,
): TransitionResult {
  if (action === "revise") {
    return { ok: true, state: "ai_generated" };
  }

  if (action === "reject") {
    return { ok: true, state: "rejected" };
  }

  if (role === "operator" && action === "approve") {
    if (currentState !== "ai_generated") {
      return { ok: false, error: `Cannot transition from ${currentState} as operator` };
    }
    return { ok: true, state: "operator_reviewed" };
  }

  if (role === "owner" && action === "approve") {
    if (currentState !== "operator_reviewed") {
      return { ok: false, error: `Cannot approve from ${currentState}` };
    }
    return { ok: true, state: "owner_approved" };
  }

  return { ok: false, error: "Invalid action/role combination" };
}
