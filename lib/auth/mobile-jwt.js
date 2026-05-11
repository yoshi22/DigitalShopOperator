import { SignJWT, jwtVerify } from "jose";

const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET ?? "dev-secret-change-in-production");

const ACCESS_TTL  = 60 * 60;          // 1 hour (seconds)
const REFRESH_TTL = 60 * 60 * 24 * 90; // 90 days

export async function signAccessToken(payload) {
  return new SignJWT({ ...payload, type: "access" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TTL}s`)
    .sign(secret());
}

export async function signRefreshToken(payload) {
  return new SignJWT({ ...payload, type: "refresh" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${REFRESH_TTL}s`)
    .sign(secret());
}

export async function verifyAccessToken(token) {
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.type !== "access") return null;
    return payload;
  } catch {
    return null;
  }
}

export async function verifyRefreshToken(token) {
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.type !== "refresh") return null;
    return payload;
  } catch {
    return null;
  }
}
