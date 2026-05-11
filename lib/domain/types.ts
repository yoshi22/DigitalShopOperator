export const APP_ROLES = ["operator", "owner"] as const;
export type AppRole = (typeof APP_ROLES)[number];

export function toAppRole(value: unknown): AppRole | null {
  return APP_ROLES.includes(value as AppRole) ? (value as AppRole) : null;
}

export const CHANNELS = ["google", "insta", "line", "web", "lp"] as const;
export type Channel = (typeof CHANNELS)[number];

export const CONTENT_STATES = [
  "draft",
  "ai_generated",
  "operator_reviewed",
  "owner_approved",
  "published",
  "rejected",
] as const;
export type ContentState = (typeof CONTENT_STATES)[number];

export function toContentState(value: unknown): ContentState | null {
  return CONTENT_STATES.includes(value as ContentState) ? (value as ContentState) : null;
}

export const APPROVAL_ACTIONS = ["approve", "revise", "reject"] as const;
export type ApprovalAction = (typeof APPROVAL_ACTIONS)[number];

export function toApprovalAction(value: unknown): ApprovalAction | null {
  return APPROVAL_ACTIONS.includes(value as ApprovalAction) ? (value as ApprovalAction) : null;
}

export type AppUser = {
  id?: string | null;
  email?: string | null;
  name?: string | null;
  role?: AppRole | null;
  orgId?: string | null;
  storeId?: string | null;
};

export type AppSession = {
  user: AppUser;
};

export type MobileTokenPayload = {
  userId: string;
  email?: string | null;
  name?: string | null;
  role?: AppRole | null;
  orgId?: string | null;
  storeId?: string | null;
  type?: "access" | "refresh";
  iat?: number;
  exp?: number;
};
