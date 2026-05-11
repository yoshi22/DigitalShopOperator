import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";

const BASE_URL = Constants.expoConfig?.extra?.apiBase ?? "https://dso.example.jp";

const ACCESS_TOKEN_KEY  = "dso_access_token";
const REFRESH_TOKEN_KEY = "dso_refresh_token";

export class ApiError extends Error {
  constructor(message, { status, payload } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

function apiUrl(path) {
  return path.startsWith("http") ? path : `${BASE_URL}${path}`;
}

async function readJson(res) {
  return res.json().catch(() => null);
}

async function assertOk(res, fallbackMessage) {
  if (res.ok) return;
  const payload = await readJson(res);
  throw new ApiError(payload?.error ?? fallbackMessage, {
    status: res.status,
    payload,
  });
}

async function refreshAccessToken() {
  const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  if (!refreshToken) return null;
  try {
    const res = await fetch(apiUrl("/api/auth/mobile/refresh"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });
    if (!res.ok) return null;
    const { accessToken } = await res.json();
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
    return accessToken;
  } catch {
    return null;
  }
}

export async function apiFetch(path, options = {}) {
  let accessToken = await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);

  const doFetch = async (token) => {
    const headers = {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
    return fetch(apiUrl(path), { ...options, headers });
  };

  let res = await doFetch(accessToken);

  if (res.status === 401 && accessToken) {
    // Token expired — try to refresh
    const newToken = await refreshAccessToken();
    if (newToken) {
      res = await doFetch(newToken);
    }
  }

  return res;
}

export async function apiGet(path) {
  const res = await apiFetch(path);
  await assertOk(res, `GET ${path} failed: ${res.status}`);
  return readJson(res);
}

export async function apiPost(path, body) {
  const res = await apiFetch(path, {
    method: "POST",
    body: JSON.stringify(body),
  });
  await assertOk(res, `POST ${path} failed: ${res.status}`);
  return readJson(res);
}
