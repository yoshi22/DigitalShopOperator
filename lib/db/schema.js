import {
  pgTable, text, integer, boolean, timestamp, jsonb, uniqueIndex, index
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ────────────────────────────────────────────────
// Auth.js (NextAuth v5) required tables
// ────────────────────────────────────────────────
export const users = pgTable("users", {
  id:            text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name:          text("name"),
  email:         text("email").unique().notNull(),
  emailVerified: timestamp("email_verified", { withTimezone: true }),
  image:         text("image"),
  createdAt:     timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const accounts = pgTable("accounts", {
  userId:            text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type:              text("type").notNull(),
  provider:          text("provider").notNull(),
  providerAccountId: text("provider_account_id").notNull(),
  refresh_token:     text("refresh_token"),
  access_token:      text("access_token"),
  expires_at:        integer("expires_at"),
  token_type:        text("token_type"),
  scope:             text("scope"),
  id_token:          text("id_token"),
  session_state:     text("session_state"),
}, (t) => [uniqueIndex("accounts_provider_unique").on(t.provider, t.providerAccountId)]);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId:       text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expires:      timestamp("expires", { withTimezone: true }).notNull(),
});

export const verificationTokens = pgTable("verification_tokens", {
  identifier: text("identifier").notNull(),
  token:      text("token").notNull(),
  expires:    timestamp("expires", { withTimezone: true }).notNull(),
}, (t) => [uniqueIndex("vt_identifier_token_unique").on(t.identifier, t.token)]);

// ────────────────────────────────────────────────
// Business tables
// ────────────────────────────────────────────────
export const organizations = pgTable("organizations", {
  id:        text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name:      text("name").notNull(),
  plan:      text("plan").notNull().default("lite"), // 'lite' | 'standard' | 'multi'
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const memberships = pgTable("memberships", {
  id:      text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  orgId:   text("org_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
  userId:  text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  role:    text("role").notNull(), // 'operator' | 'owner'
  storeId: text("store_id"),       // owner の場合は特定店舗に紐付き（後で FK 追加）
}, (t) => [uniqueIndex("memberships_org_user_unique").on(t.orgId, t.userId)]);

export const industryTemplates = pgTable("industry_templates", {
  id:                     text("id").primaryKey(), // 'salon' | 'cafe' | 'nail' ...
  name:                   text("name").notNull(),
  defaultFreq:            text("default_freq"),
  defaultKpis:            jsonb("default_kpis").$type(),
  defaultNgWords:         text("default_ng_words").array().default([]),
  defaultContentCategories: text("default_content_categories").array().default([]),
  defaultCarefulWords:    text("default_careful_words").array().default([]),
  defaultReportItems:     text("default_report_items").array().default([]),
});

export const stores = pgTable("stores", {
  id:                  text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  orgId:               text("org_id").notNull().references(() => organizations.id, { onDelete: "cascade" }),
  name:                text("name").notNull(),
  industry:            text("industry").notNull(), // 'salon' | 'cafe' | 'restaurant' | ...
  address:             text("address"),
  phone:               text("phone"),
  templateId:          text("template_id").references(() => industryTemplates.id),
  // Google Business Profile 連携 (Phase 3)
  gbpLocationId:       text("gbp_location_id"),
  gbpAccountId:        text("gbp_account_id"),
  gbpAccessToken:      text("gbp_access_token"),
  gbpRefreshToken:     text("gbp_refresh_token"),
  gbpTokenExpiresAt:   timestamp("gbp_token_expires_at", { withTimezone: true }),
  // SNS 連携 (Phase 5)
  igUserId:            text("ig_user_id"),
  lineChannelId:       text("line_channel_id"),
  createdAt:           timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const storeSettings = pgTable("store_settings", {
  storeId:         text("store_id").primaryKey().references(() => stores.id, { onDelete: "cascade" }),
  ngWords:         text("ng_words").array().default([]),
  notifyPrefs:     jsonb("notify_prefs").default({
    approval_pending:      true,
    review_reply_overdue:  true,
    monthly_report:        true,
    risk_alert:            true,
    competitor_change:     false,
  }),
  expoPushTokens:  text("expo_push_tokens").array().default([]),
  updatedAt:       timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id:         text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  storeId:    text("store_id").notNull().references(() => stores.id, { onDelete: "cascade" }),
  channel:    text("channel").notNull().default("google"),
  externalId: text("external_id").notNull(),
  rating:     integer("rating"),
  authorName: text("author_name"),
  body:       text("body"),
  postedAt:   timestamp("posted_at", { withTimezone: true }),
  sentiment:  text("sentiment"),
  categories: text("categories").array().default([]),
  riskFlags:  jsonb("risk_flags").default({}),
  createdAt:  timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [uniqueIndex("reviews_store_external_unique").on(t.storeId, t.externalId),
           index("reviews_store_posted_idx").on(t.storeId, t.postedAt)]);

export const reviewReplies = pgTable("review_replies", {
  id:          text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  reviewId:    text("review_id").notNull().references(() => reviews.id, { onDelete: "cascade" }),
  body:        text("body").notNull(),
  state:       text("state").notNull().default("draft"),
  // state: draft | ai_generated | operator_reviewed | owner_approved | published | rejected
  aiDraftId:   text("ai_draft_id"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt:   timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt:   timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const posts = pgTable("posts", {
  id:          text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  storeId:     text("store_id").notNull().references(() => stores.id, { onDelete: "cascade" }),
  channel:     text("channel").notNull(), // 'google' | 'insta' | 'line' | 'web'
  body:        text("body").notNull(),
  imageUrl:    text("image_url"),
  state:       text("state").notNull().default("draft"),
  scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  riskFlags:   jsonb("risk_flags").default({}),
  aiDraftId:   text("ai_draft_id"),
  createdBy:   text("created_by").references(() => users.id),
  createdAt:   timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt:   timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [index("posts_store_state_idx").on(t.storeId, t.state)]);

export const aiDrafts = pgTable("ai_drafts", {
  id:            text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  storeId:       text("store_id").notNull().references(() => stores.id, { onDelete: "cascade" }),
  targetType:    text("target_type").notNull(), // 'reply' | 'post'
  targetId:      text("target_id"),
  promptVersion: text("prompt_version").notNull().default("v1"),
  model:         text("model").notNull().default("claude-sonnet-4-6"),
  inputPayload:  jsonb("input_payload").notNull(),
  outputText:    text("output_text").notNull(),
  riskCheck:     jsonb("risk_check").default({}),
  tokensUsed:    integer("tokens_used"),
  createdAt:     timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const approvals = pgTable("approvals", {
  id:         text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  targetType: text("target_type").notNull(), // 'reply' | 'post'
  targetId:   text("target_id").notNull(),
  action:     text("action").notNull(),      // 'approve' | 'revise' | 'reject'
  actorId:    text("actor_id").notNull().references(() => users.id),
  actorRole:  text("actor_role").notNull(),
  comment:    text("comment"),
  createdAt:  timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [index("approvals_target_idx").on(t.targetType, t.targetId)]);

export const auditLogs = pgTable("audit_logs", {
  id:         text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  orgId:      text("org_id").notNull().references(() => organizations.id),
  actorId:    text("actor_id").references(() => users.id),
  action:     text("action").notNull(),
  targetType: text("target_type"),
  targetId:   text("target_id"),
  payload:    jsonb("payload").default({}),
  createdAt:  timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [index("audit_logs_org_created_idx").on(t.orgId, t.createdAt)]);

export const devices = pgTable("devices", {
  id:            text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId:        text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expoPushToken: text("expo_push_token").notNull(),
  platform:      text("platform").notNull(), // 'ios' | 'android'
  appVersion:    text("app_version"),
  lastSeenAt:    timestamp("last_seen_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt:     timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [uniqueIndex("devices_user_token_idx").on(t.userId, t.expoPushToken)]);

export const monthlyReports = pgTable("monthly_reports", {
  id:        text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  storeId:   text("store_id").notNull().references(() => stores.id, { onDelete: "cascade" }),
  period:    text("period").notNull(), // "YYYY-MM"
  kpis:      jsonb("kpis").notNull().default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
}, (t) => [uniqueIndex("monthly_reports_store_period_idx").on(t.storeId, t.period)]);

// ────────────────────────────────────────────────
// Relations
// ────────────────────────────────────────────────
export const organizationsRelations = relations(organizations, ({ many }) => ({
  memberships: many(memberships),
  stores:      many(stores),
  auditLogs:   many(auditLogs),
}));

export const storesRelations = relations(stores, ({ one, many }) => ({
  organization: one(organizations, { fields: [stores.orgId], references: [organizations.id] }),
  settings:     one(storeSettings, { fields: [stores.id], references: [storeSettings.storeId] }),
  reviews:      many(reviews),
  posts:        many(posts),
}));

export const membershipsRelations = relations(memberships, ({ one }) => ({
  organization: one(organizations, { fields: [memberships.orgId], references: [organizations.id] }),
  user:         one(users, { fields: [memberships.userId], references: [users.id] }),
}));

export const reviewsRelations = relations(reviews, ({ one, many }) => ({
  store:   one(stores, { fields: [reviews.storeId], references: [stores.id] }),
  replies: many(reviewReplies),
}));

export const reviewRepliesRelations = relations(reviewReplies, ({ one }) => ({
  review: one(reviews, { fields: [reviewReplies.reviewId], references: [reviews.id] }),
}));

export const postsRelations = relations(posts, ({ one }) => ({
  store: one(stores, { fields: [posts.storeId], references: [stores.id] }),
}));
