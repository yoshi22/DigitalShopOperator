# 外部 API 取得ガイド

**対象サービス**: 店舗デジタル店長AI  
**作成日**: 2026-05-11  
**重要度**: Phase 3 の実装はこの取得が完了していることが前提条件

---

## 概要

MVP で必要な外部 API は以下の 3 つ。それぞれ事業者アカウントと API アクセス権限の申請が必要。

| API | 取得期間 | 難易度 | MVP で必要 |
|---|---|---|---|
| Google Business Profile API | 数日〜2週間 | ★★☆ | **必須** |
| Meta Graph API（Instagram） | 2週間〜2ヶ月 | ★★★ | MVP 後（Phase 5） |
| LINE Messaging API | 即日〜数日 | ★☆☆ | MVP 後（Phase 5） |

---

## 1. Google Business Profile API

### 概要
Google が提供する GBP（旧 Google My Business）の口コミ・投稿・店舗情報を読み書きする API。  
正式名称: **Google Business Profile API（My Business Business Information API 等）**

### 取得ステップ

#### Step 1: Google Cloud Console でプロジェクト作成
1. https://console.cloud.google.com/ にアクセス
2. 新規プロジェクト作成（例: `dso-production`）
3. 課金アカウントを設定（GBP API は無料枠内に収まる可能性が高い）

#### Step 2: GBP API の有効化（要申請）
**重要**: Google Business Profile API は一般公開 API ではなく、**個別申請が必要**。

1. GCP コンソール → 「API とサービス」→「ライブラリ」
2. 以下の API を検索して**有効化リクエスト**:
   - `My Business Business Information API`
   - `My Business Notifications API`（口コミ通知用）
   - `My Business Account Management API`
3. Google の申請フォームに必要事項記入（使途・会社情報・テスト URL 等）
4. **審査期間**: 数日〜2週間（稀に数ヶ月かかることもある）

申請フォーム: https://developers.google.com/my-business/content/prereqs

#### Step 3: OAuth 2.0 認証設定
1. GCP → 「API とサービス」→「認証情報」→ OAuth クライアント ID 作成
2. アプリケーション種類: 「ウェブアプリケーション」
3. 承認済みリダイレクト URI: `https://your-domain.com/api/integrations/google/callback`
4. OAuth 同意画面でスコープ設定:
   - `https://www.googleapis.com/auth/business.manage`

#### Step 4: API キー発行
1. GCP → 「API とサービス」→「認証情報」→「APIキーを作成」
2. キーを Vercel 環境変数に設定: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`

### 主要エンドポイント（実装時参考）

```
# 口コミ取得
GET https://mybusiness.googleapis.com/v4/accounts/{accountId}/locations/{locationId}/reviews

# 口コミ返信
PUT https://mybusiness.googleapis.com/v4/accounts/{accountId}/locations/{locationId}/reviews/{reviewId}/reply

# 投稿作成（ローカル投稿）
POST https://mybusiness.googleapis.com/v4/accounts/{accountId}/locations/{locationId}/localPosts

# 店舗情報取得
GET https://mybusinessbusinessinformation.googleapis.com/v1/locations/{locationId}
```

### 注意点
- **個人アカウントでの申請は不可**。Google Workspace アカウント（会社メール）推奨
- テスト用の GBP 店舗（自社店舗 or テスト店舗）が必要
- API のレート制限: クォータ上限あり（基本的に MVP 規模では問題なし）
- 口コミ取得は **毎時ポーリング推奨**（Webhook は提供なし）

---

## 2. Meta Graph API（Instagram）

> **注意**: MVP スコープ外。本番フェーズ（Phase 5 以降）で実装。記録のみ。

### 取得ステップ

#### Step 1: Meta for Business アカウント
1. https://business.facebook.com/ で Business アカウント作成
2. 会社情報・本人確認書類の提出が必要な場合あり

#### Step 2: Meta Developer アカウント
1. https://developers.facebook.com/ でアカウント作成
2. 「アプリを作成」→「ビジネス」タイプを選択

#### Step 3: Instagram Graph API の設定
1. アプリに「Instagram Graph API」製品を追加
2. Instagram Business Account または Creator Account が必要（個人アカウント不可）
3. 必要な権限（パーミッション）:
   - `instagram_basic`
   - `instagram_content_publish`（投稿作成）
   - `pages_read_engagement`（インサイト）

#### Step 4: App Review（本番アクセス申請）
- **最大のハードル**: Meta の App Review が必要
- 審査期間: **最短 2 週間〜、本番権限は 1〜2 ヶ月**
- 審査で必要なもの: 動作するデモ動画、プライバシーポリシー URL、利用規約 URL、ビジネス確認

### 注意点
- 投稿はメディア（画像/動画）が必須（テキストのみ投稿は不可）
- 画像は事前に `createMedia` エンドポイントでアップロード → container 化 → `publishMedia`
- フォロワー数・インサイトの取得は追加パーミッション申請が必要

---

## 3. LINE Messaging API

> **注意**: MVP スコープ外。本番フェーズ（Phase 5 以降）で実装。記録のみ。

### 取得ステップ

#### Step 1: LINE Business ID 取得
1. https://account.line.biz/ でビジネスアカウント作成
2. メールアドレスまたは LINE アカウントで登録（即日）

#### Step 2: LINE 公式アカウント開設
1. https://www.linebiz.com/jp/entry/official-account/ から申請
2. 無料プランから始められる（メッセージ数上限あり）
3. 店舗情報・業種を入力 → 承認（即日〜数日）

#### Step 3: Messaging API 有効化
1. LINE Official Account Manager で「設定」→「Messaging API」
2. 「Messaging API を利用する」→ プロバイダ選択 or 新規作成
3. チャネルアクセストークン発行（長期トークン を Vercel 環境変数に設定）

#### Step 4: Webhook 設定
1. Webhook URL: `https://your-domain.com/api/integrations/line/webhook`
2. LINE プラットフォームから POST で受信する
3. 署名検証（`x-line-signature` ヘッダ）の実装が必要

### 主要機能（実装時参考）
- **ブロードキャスト**: 友達全員への一斉配信（キャンペーン配信）
- **ナローキャスト**: セグメント別配信
- **リッチメッセージ**: 画像+テキスト+ボタン
- **Flex Message**: カード型の柔軟なデザイン

---

## 4. 取得スケジュール（推奨）

```
今すぐ（Phase 0 完了直後）:
  □ Google Cloud Console プロジェクト作成
  □ GBP API アクセス申請 → 数日〜2週間で承認待ち

Phase 1 実装中（並行作業）:
  □ GBP API の審査結果待ち
  □ LINE Business ID 取得（将来用、今のうちに確保）

Phase 3 開始前（必須）:
  □ GBP API の承認完了 ✓
  □ OAuth 認証設定完了 ✓
  □ テスト口コミの読み取り動作確認 ✓

Phase 5 開始前（将来用）:
  □ Meta for Business アカウント取得
  □ App Review 申請（2ヶ月前から着手）
```

---

## 5. 環境変数一覧（実装時設定）

```bash
# Google Business Profile
GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx
GOOGLE_REDIRECT_URI=https://your-domain.com/api/integrations/google/callback

# Meta / Instagram（将来）
META_APP_ID=xxx
META_APP_SECRET=xxx
META_REDIRECT_URI=https://your-domain.com/api/integrations/meta/callback

# LINE（将来）
LINE_CHANNEL_ACCESS_TOKEN=xxx
LINE_CHANNEL_SECRET=xxx
```

Vercel Env で管理（`vercel env add` または Vercel Dashboard → Settings → Environment Variables）。
