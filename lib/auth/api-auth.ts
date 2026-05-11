import { auth } from "../auth";
import { verifyAccessToken } from "./mobile-jwt";
import type { AppSession } from "../domain/types";

/**
 * Authenticate an API request from either:
 * - Mobile app (Authorization: Bearer <accessToken>)
 * - Web browser (NextAuth cookie session)
 *
 * Returns a session-like object: { user: { id, email, role, orgId, storeId } }
 * Returns null if not authenticated.
 */
export async function authenticateRequest(req: Request): Promise<AppSession | null> {
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7);
    const payload = await verifyAccessToken(token);
    if (payload) {
      return {
        user: {
          id:      payload.userId,
          email:   payload.email,
          name:    payload.name,
          role:    payload.role,
          orgId:   payload.orgId,
          storeId: payload.storeId,
        },
      };
    }
    return null; // invalid Bearer token → reject (don't fall through to cookie)
  }

  // Fall back to cookie-based NextAuth session
  const session = await auth();
  return session as AppSession | null;
}
