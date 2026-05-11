# データモデル設計

**対象サービス**: 店舗デジタル店長AI  
**作成日**: 2026-05-11  
**DB**: Neon Serverless Postgres + Drizzle ORM

---

## ER 図（概要）

```
organizations
    │
    ├── memberships ──── users
    │
    └── stores
            │
            ├── store_settings
            ├── reviews
            │       └── review_replies ──── ai_drafts
            ├── posts ──── ai_drafts
            │
            └── audit_logs

industry_templates  (マスターデータ)
```

---

## テーブル定義

### organizations
```sql
CREATE TABLE organizations (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name        TEXT NOT NULL,
  plan        TEXT NOT NULL DEFAULT 'lite',  -- 'lite' | 'standard' | 'multi'
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### users
```sql
CREATE TABLE users (
  id            TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  email         TEXT UNIQUE NOT NULL,
  name          TEXT,
  image         TEXT,
  email_verified TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### memberships（ユーザーと組織の関係、ロール定義）
```sql
CREATE TABLE memberships (
  id       TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id   TEXT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id  TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role     TEXT NOT NULL,  -- 'operator' | 'owner'
  store_id TEXT REFERENCES stores(id) ON DELETE SET NULL,  -- owner の場合は特定店舗に紐付き
  UNIQUE(org_id, user_id)
);
```

### stores
```sql
CREATE TABLE stores (
  id              TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id          TEXT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  industry        TEXT NOT NULL,  -- 'salon' | 'cafe' | 'restaurant' | 'nail' | 'este' | 'seitai' | 'gym'
  address         TEXT,
  phone           TEXT,
  -- 外部 API 連携（Phase 3 以降）
  gbp_location_id TEXT,            -- Google Business Profile の location ID
  gbp_account_id  TEXT,            -- GBP account ID
  gbp_access_token TEXT,           -- 暗号化して保存
  gbp_refresh_token TEXT,          -- 暗号化して保存
  gbp_token_expires_at TIMESTAMPTZ,
  ig_user_id      TEXT,            -- Instagram ユーザー ID（Phase 5）
  line_channel_id TEXT,            -- LINE チャネル ID（Phase 5）
  -- テンプレート適用
  template_id     TEXT REFERENCES industry_templates(id),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### store_settings
```sql
CREATE TABLE store_settings (
  store_id       TEXT PRIMARY KEY REFERENCES stores(id) ON DELETE CASCADE,
  ng_words       TEXT[] NOT NULL DEFAULT '{}',
  notify_prefs   JSONB NOT NULL DEFAULT '{
    "approval_pending": true,
    "review_reply_overdue": true,
    "monthly_report": true,
    "risk_alert": true,
    "competitor_change": false
  }',
  expo_push_tokens TEXT[] NOT NULL DEFAULT '{}',  -- Phase 5 でモバイル push に使用
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### reviews（Google 口コミ）
```sql
CREATE TABLE reviews (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  store_id     TEXT NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  channel      TEXT NOT NULL DEFAULT 'google',  -- 'google' | 'insta' | 'line'
  external_id  TEXT NOT NULL,   -- Google の reviewId
  rating       INTEGER,         -- 1〜5
  author_name  TEXT,
  body         TEXT,
  posted_at    TIMESTAMPTZ,
  sentiment    TEXT,            -- 'positive' | 'neutral' | 'negative' (AI 分類)
  categories   TEXT[] DEFAULT '{}', -- ['接客', '技術', '価格', '待ち時間'] 等
  risk_flags   JSONB DEFAULT '{}',  -- { "yakki_law": false, "low_rating": true }
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(store_id, external_id)
);
```

### review_replies（口コミへの返信）
```sql
CREATE TABLE review_replies (
  id             TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  review_id      TEXT NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  body           TEXT NOT NULL,
  state          TEXT NOT NULL DEFAULT 'draft',
  -- state: 'draft' | 'ai_generated' | 'operator_reviewed' | 'owner_approved' | 'published' | 'rejected'
  ai_draft_id    TEXT REFERENCES ai_drafts(id),
  published_at   TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### posts（投稿）
```sql
CREATE TABLE posts (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  store_id     TEXT NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  channel      TEXT NOT NULL,  -- 'google' | 'insta' | 'line' | 'web'
  body         TEXT NOT NULL,
  image_url    TEXT,
  state        TEXT NOT NULL DEFAULT 'draft',
  -- state: 'draft' | 'ai_generated' | 'operator_reviewed' | 'owner_approved' | 'published' | 'rejected'
  scheduled_at TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  risk_flags   JSONB DEFAULT '{}',
  ai_draft_id  TEXT REFERENCES ai_drafts(id),
  created_by   TEXT REFERENCES users(id),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### ai_drafts（AI 生成の記録）
```sql
CREATE TABLE ai_drafts (
  id              TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  store_id        TEXT NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  target_type     TEXT NOT NULL,  -- 'reply' | 'post'
  target_id       TEXT,           -- review_replies.id または posts.id
  prompt_version  TEXT NOT NULL DEFAULT 'v1',
  model           TEXT NOT NULL DEFAULT 'claude-sonnet-4-6',
  input_payload   JSONB NOT NULL,  -- {review_text, store_name, industry, ng_words, ...}
  output_text     TEXT NOT NULL,
  risk_check      JSONB NOT NULL DEFAULT '{}',  -- {yakki_law: false, keihyo_law: false, ng_word_hit: null}
  tokens_used     INTEGER,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### approvals（承認・差し戻し記録）
```sql
CREATE TABLE approvals (
  id           TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  target_type  TEXT NOT NULL,  -- 'reply' | 'post'
  target_id    TEXT NOT NULL,
  action       TEXT NOT NULL,  -- 'approve' | 'revise' | 'reject'
  actor_id     TEXT NOT NULL REFERENCES users(id),
  actor_role   TEXT NOT NULL,  -- 'operator' | 'owner'
  comment      TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### audit_logs（監査ログ）
```sql
CREATE TABLE audit_logs (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  org_id      TEXT NOT NULL REFERENCES organizations(id),
  actor_id    TEXT REFERENCES users(id),
  action      TEXT NOT NULL,   -- 'review.reply.generated' | 'post.approved' | 'store.connected_gbp' 等
  target_type TEXT,
  target_id   TEXT,
  payload     JSONB DEFAULT '{}',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### industry_templates（マスターデータ）
```sql
CREATE TABLE industry_templates (
  id                       TEXT PRIMARY KEY,  -- 'salon' | 'cafe' | 'nail' ...
  name                     TEXT NOT NULL,
  default_freq             TEXT,   -- 「月24本（Google 8 / IG 12 / LINE 4）」
  default_kpis             JSONB,  -- ["新規予約数", "指名率", ...]
  default_ng_words         TEXT[],
  default_content_categories TEXT[],
  default_careful_words    TEXT[],
  default_report_items     TEXT[]
);
```

---

## NextAuth テーブル（Auth.js Drizzle adapter が自動作成）

```sql
-- Auth.js が自動管理（手動定義不要）
accounts       -- OAuth プロバイダ連携
sessions       -- セッション
verification_tokens  -- マジックリンク用
```

---

## インデックス設計

```sql
CREATE INDEX ON reviews(store_id, posted_at DESC);
CREATE INDEX ON review_replies(review_id);
CREATE INDEX ON review_replies(state) WHERE state != 'published';
CREATE INDEX ON posts(store_id, scheduled_at) WHERE state = 'owner_approved';
CREATE INDEX ON posts(store_id, state);
CREATE INDEX ON ai_drafts(target_type, target_id);
CREATE INDEX ON audit_logs(org_id, created_at DESC);
CREATE INDEX ON approvals(target_type, target_id);
```

---

## マルチテナント安全性

全クエリで `org_id` または `store_id` のフィルタを強制する:

```js
// lib/db/guards.js — 全ての DB アクセス関数に適用
export async function getReviews(db, storeId, userId) {
  // まずユーザーがこの store にアクセス権あるか確認
  const member = await db.query.memberships.findFirst({
    where: and(eq(memberships.userId, userId), eq(memberships.storeId, storeId))
  });
  if (!member) throw new Error('Unauthorized');
  
  return db.query.reviews.findMany({
    where: eq(reviews.storeId, storeId),
    orderBy: desc(reviews.postedAt),
    limit: 50
  });
}
```
