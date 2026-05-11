// Google Business Profile API integration
// Requires: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI env vars
// API access must be approved by Google before use: https://developers.google.com/my-business/content/prereqs

const GBP_SCOPE = "https://www.googleapis.com/auth/business.manage";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

/**
 * Build the OAuth authorization URL to redirect the store owner to
 */
type LocalPostInput = {
  body: string;
  callToAction?: Record<string, unknown> | null;
};

export function buildAuthUrl(storeId: string) {
  const params = new URLSearchParams({
    client_id:     process.env.GOOGLE_CLIENT_ID,
    redirect_uri:  process.env.GOOGLE_REDIRECT_URI,
    response_type: "code",
    scope:         GBP_SCOPE,
    access_type:   "offline",
    prompt:        "consent",
    state:         storeId, // passed back in callback to identify the store
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

/**
 * Exchange authorization code for access + refresh tokens
 */
export async function exchangeCode(code: string) {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id:     process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri:  process.env.GOOGLE_REDIRECT_URI,
      grant_type:    "authorization_code",
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Token exchange failed: ${err}`);
  }
  return res.json();
}

/**
 * Refresh an expired access token
 */
export async function refreshAccessToken(refreshToken: string) {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      refresh_token: refreshToken,
      client_id:     process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      grant_type:    "refresh_token",
    }),
  });
  if (!res.ok) throw new Error("Token refresh failed");
  return res.json();
}

/**
 * Get all accounts for the authenticated user
 */
export async function getAccounts(accessToken: string) {
  const res = await fetch("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error(`getAccounts failed: ${res.status}`);
  return res.json();
}

/**
 * List reviews for a GBP location
 */
export async function listReviews(accessToken: string, accountId: string, locationId: string) {
  const url = `https://mybusiness.googleapis.com/v4/accounts/${accountId}/locations/${locationId}/reviews`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error(`listReviews failed: ${res.status}`);
  return res.json(); // { reviews: [...], nextPageToken }
}

/**
 * Post a reply to a review
 */
export async function replyToReview(accessToken: string, accountId: string, locationId: string, reviewId: string, replyText: string) {
  const url = `https://mybusiness.googleapis.com/v4/accounts/${accountId}/locations/${locationId}/reviews/${reviewId}/reply`;
  const res = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ comment: replyText }),
  });
  if (!res.ok) throw new Error(`replyToReview failed: ${res.status}`);
  return res.json();
}

/**
 * Create a local post on GBP
 */
export async function createLocalPost(accessToken: string, accountId: string, locationId: string, { body, callToAction = null }: LocalPostInput) {
  const url = `https://mybusiness.googleapis.com/v4/accounts/${accountId}/locations/${locationId}/localPosts`;
  const payload: Record<string, unknown> = {
    languageCode: "ja",
    summary:      body,
    topicType:    "STANDARD",
  };
  if (callToAction) payload.callToAction = callToAction;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`createLocalPost failed: ${res.status}`);
  return res.json();
}
