import { sendPushToUser } from "./push.js";

const RESEND_API_URL = "https://api.resend.com/emails";

async function sendEmail({ to, subject, html }) {
  const res = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.AUTH_RESEND_KEY}`,
    },
    body: JSON.stringify({
      from: process.env.AUTH_EMAIL_FROM ?? "noreply@digitalshopoperator.jp",
      to,
      subject,
      html,
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Resend error ${res.status}: ${err}`);
  }
  return res.json();
}

export async function notifyApprovalPending({ to, storeName, itemType, itemId, ownerUserId }) {
  const label = itemType === "reply" ? "口コミ返信案" : "投稿案";

  // Email notification
  await sendEmail({
    to,
    subject: `【承認待ち】${storeName} に ${label} があります`,
    html: `
      <p>${storeName} の ${label} が承認待ちです。</p>
      <p><a href="${process.env.NEXTAUTH_URL}/owner/approvals">アプリで確認する</a></p>
    `,
  }).catch(err => console.error("Email notification failed:", err.message));

  // Push notification (if ownerUserId provided)
  if (ownerUserId) {
    await sendPushToUser(ownerUserId, {
      title: `${storeName} — 承認待ち`,
      body:  `${label}が届きました。確認してください。`,
      data:  { route: "/(tabs)/approvals", itemId, itemType },
    });
  }
}

export async function notifyReviewUnanswered({ to, storeName, reviewCount }) {
  return sendEmail({
    to,
    subject: `【未返信アラート】${storeName} に ${reviewCount} 件の未返信口コミがあります`,
    html: `
      <p>${storeName} で 3 日以上返信していない口コミが ${reviewCount} 件あります。</p>
      <p><a href="${process.env.NEXTAUTH_URL}/operator/reviews">口コミを確認する</a></p>
    `,
  });
}

export async function notifyMonthlyReport({ to, storeName, period, kpis }) {
  return sendEmail({
    to,
    subject: `【月次レポート】${storeName} ${period} の実績`,
    html: `
      <h2>${storeName} ${period} 月次レポート</h2>
      <ul>
        <li>口コミ件数: ${kpis.reviewCount} 件</li>
        <li>平均評価: ${kpis.avgRating ?? "–"} / 5</li>
        <li>返信率: ${kpis.replyRate}%</li>
        <li>投稿件数: ${kpis.publishedPosts} 件</li>
      </ul>
      <p><a href="${process.env.NEXTAUTH_URL}/owner/report">レポートを見る</a></p>
    `,
  });
}

export async function notifyRiskAlert({ to, storeName, targetType, targetId, riskLabels }) {
  return sendEmail({
    to,
    subject: `【リスクアラート】${storeName} の AI 生成文にリスク表現が検出されました`,
    html: `
      <p>${storeName} の AI 生成文（${targetType} #${targetId}）でリスク表現が検出されました。</p>
      <p>検出項目: ${riskLabels.join("、")}</p>
      <p>オペレーターが内容を確認し、修正を行ってください。</p>
    `,
  });
}
