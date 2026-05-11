import { auth } from "./lib/auth.js";
import { NextResponse } from "next/server";

// Mobile API paths that accept Bearer tokens (skip cookie-session redirect)
const MOBILE_API_PATHS = [
  "/api/auth/mobile",
  "/api/me",
  "/api/reviews",
  "/api/approvals",
  "/api/reports",
  "/api/devices",
];

function addCorsHeaders(response, origin) {
  const allowed = getAllowedOrigins();
  if (origin && (allowed.includes(origin) || allowed.includes("*"))) {
    response.headers.set("Access-Control-Allow-Origin", origin);
  } else if (!origin) {
    // Native app requests have no Origin header — allow if they carry a Bearer token
    response.headers.set("Access-Control-Allow-Origin", "*");
  }
  response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  response.headers.set("Access-Control-Max-Age", "86400");
  return response;
}

function getAllowedOrigins() {
  const base = [
    "http://localhost:8081",   // Expo dev server
    "http://localhost:3000",   // Next.js local
  ];
  const extra = process.env.ALLOWED_MOBILE_ORIGINS
    ? process.env.ALLOWED_MOBILE_ORIGINS.split(",").map(s => s.trim())
    : [];
  return [...base, ...extra];
}

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const origin = req.headers.get("origin") ?? "";

  // Handle CORS preflight for API routes
  if (req.method === "OPTIONS" && pathname.startsWith("/api/")) {
    const res = new NextResponse(null, { status: 204 });
    return addCorsHeaders(res, origin);
  }

  // For mobile API paths: add CORS headers and skip session-based redirect
  const isMobileApi = MOBILE_API_PATHS.some(p => pathname.startsWith(p));
  if (isMobileApi) {
    const res = NextResponse.next();
    return addCorsHeaders(res, origin);
  }

  const session = req.auth;

  // Unprotected paths
  const publicPaths = ["/login", "/", "/pricing", "/features", "/industries",
    "/diagnostic", "/contact", "/thanks", "/api/auth"];
  const isPublic = publicPaths.some(p => pathname === p || pathname.startsWith(p + "/"));
  if (isPublic) return NextResponse.next();

  // Not logged in → redirect to login
  if (!session) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  const role = session.user?.role;

  // Operator routes: only 'operator' role allowed
  if (pathname.startsWith("/operator") && role !== "operator") {
    return NextResponse.redirect(new URL(role === "owner" ? "/owner" : "/login", req.url));
  }

  // Owner routes: only 'owner' role allowed
  if (pathname.startsWith("/owner") && role !== "owner") {
    return NextResponse.redirect(new URL(role === "operator" ? "/operator" : "/login", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
