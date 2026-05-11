export const APPROVAL_TARGET_TYPES = Object.freeze({
  reply: "reply",
  post: "post",
});

export const APPROVAL_ACTIONS = Object.freeze({
  approve: "approve",
  revise: "revise",
  reject: "reject",
});

export const CONTENT_STATES = Object.freeze({
  aiGenerated: "ai_generated",
  operatorReviewed: "operator_reviewed",
  ownerApproved: "owner_approved",
  published: "published",
  rejected: "rejected",
});

export function isOwnerPendingReply(review) {
  return review?.reply?.state === CONTENT_STATES.operatorReviewed;
}
