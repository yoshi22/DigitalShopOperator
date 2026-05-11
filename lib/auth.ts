import NextAuth from "next-auth";
import Resend from "next-auth/providers/resend";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "./db/index";
import { accounts, sessions, users, verificationTokens } from "./db/schema";
import { eq, and } from "drizzle-orm";
import { memberships } from "./db/schema";
import { toAppRole } from "./domain/types";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: DrizzleAdapter(db, {
    usersTable:              users,
    accountsTable:           accounts,
    sessionsTable:           sessions,
    verificationTokensTable: verificationTokens,
  }),
  providers: [
    Resend({
      from: process.env.AUTH_EMAIL_FROM ?? "noreply@digitalshopoperator.jp",
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // On sign-in, load the user's membership (role + org)
        const membership = await db.query.memberships.findFirst({
          where: eq(memberships.userId, user.id),
        });
        token.userId   = user.id;
        token.role     = toAppRole(membership?.role);
        token.orgId    = membership?.orgId ?? null;
        token.storeId  = membership?.storeId ?? null;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id      = typeof token.userId === "string" ? token.userId : null;
      session.user.role    = toAppRole(token.role);
      session.user.orgId   = typeof token.orgId === "string" ? token.orgId : null;
      session.user.storeId = typeof token.storeId === "string" ? token.storeId : null;
      return session;
    },
  },
  pages: {
    signIn:  "/login",
    signOut: "/login",
    error:   "/login",
    verifyRequest: "/login?verify=1",
  },
});
