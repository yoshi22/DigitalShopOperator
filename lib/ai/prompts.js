// AI プロンプトテンプレート v1

/**
 * 口コミへの返信案を生成するプロンプトを構築する
 */
export function buildReplyPrompt({ storeName, industry, reviewBody, rating, ngWords = [], industryCareful = [] }) {
  const ngWordList = [...ngWords, ...industryCareful].filter(Boolean).join("、");

  return `あなたは「${storeName}」（業種: ${industry}）の公式アカウント担当者として、Google ビジネスプロフィールの口コミに返信文を作成してください。

## 口コミ情報
- 評価: ★${rating}/5
- 投稿内容: 「${reviewBody}」

## 返信作成の指示

1. **文体**: 丁寧語・です・ます調。過度に謙りすぎず、誠実で温かみのある表現。
2. **長さ**: 100〜200文字程度（長すぎると読まれない）。
3. **構成**:
   - 感謝 or お詫び（評価に応じて）
   - 具体的な内容への言及（口コミの内容を踏まえること）
   - 改善・継続の意思表示
   - 再来店への誘い
4. **低評価（★1〜2）の場合**: 防御的にならず、お詫びと改善姿勢を明確に示す。投稿者の感情を否定しない。
5. **高評価（★4〜5）の場合**: 具体的に感謝し、スタッフや施術内容に触れてもよい。

## 禁止事項
以下の表現は絶対に使用しないでください:
- NGワード: ${ngWordList || "なし"}
- 薬機法・景表法関連: 「治る」「治療」「完治」「治癒」「効果保証」「必ず」「絶対に」「No.1」「最高」「最安値」「他店より」
- 投稿者の名前を姓名フルネームで書くこと（「様」のみでよい）
- 過度な割引・特典の約束

## 出力形式
返信文のみを出力してください。説明文・前置き・補足は不要です。`;
}

/**
 * 投稿案（Google 投稿 or Instagram）を生成するプロンプトを構築する
 */
export function buildPostPrompt({ storeName, industry, channel, theme, ngWords = [], industryCareful = [] }) {
  const ngWordList = [...ngWords, ...industryCareful].filter(Boolean).join("、");
  const channelGuide = channel === "google"
    ? "Google ビジネスプロフィールの投稿（150〜300文字、絵文字少なめ、URLは不要）"
    : "Instagram のキャプション（150〜400文字、ハッシュタグ 3〜5個、読みやすい改行）";

  return `あなたは「${storeName}」（業種: ${industry}）のSNS・オンライン集客担当者として、以下の条件で投稿文を作成してください。

## 投稿プラットフォーム
${channelGuide}

## テーマ
${theme}

## 作成の指示
1. **文体**: 親しみやすく、専門的すぎない表現。読者（潜在顧客・既存顧客）が共感できる内容。
2. **構成**: 冒頭で興味を引く → 詳細 → 行動を促す（来店・予約・問い合わせ）
3. **業種の特性を活かす**: ${industry === "salon" ? "カラー・カット・ヘアケアの専門性" : "料理・空間・季節感"}を自然に織り込む
4. **具体性**: 抽象的な表現より、具体的なシーン・ベネフィットを描く

## 禁止事項
以下の表現は絶対に使用しないでください:
- NGワード: ${ngWordList || "なし"}
- 薬機法・景表法関連: 「治る」「効果保証」「必ず」「No.1」「最高」「最安値」
- 根拠のない比較表現・順位表示

## 出力形式
投稿文のみを出力してください。説明文は不要です。${channel === "insta" ? "\nハッシュタグは投稿文の末尾にまとめて記載してください。" : ""}`;
}

/**
 * 口コミのリスク分類プロンプト
 */
export function buildRiskClassifyPrompt({ reviewBody, rating }) {
  return `以下の口コミを分析し、JSON 形式で返してください。

口コミ: 「${reviewBody}」
評価: ★${rating}/5

出力する JSON:
{
  "sentiment": "positive" | "neutral" | "negative",
  "categories": string[],  // 該当するもの: ["接客", "技術", "価格", "待ち時間", "清潔感", "立地", "その他"]
  "risk_flags": {
    "low_rating": boolean,        // ★2以下
    "complaint": boolean,         // 明示的なクレーム
    "waiting_time": boolean,      // 待ち時間に関する不満
    "price": boolean,             // 価格への不満
    "staff": boolean,             // スタッフへの言及（ネガティブ）
    "hygiene": boolean            // 衛生面への指摘
  },
  "requires_urgent_reply": boolean  // ★1〜2 または明示クレームの場合 true
}

JSON のみを出力してください。`;
}
