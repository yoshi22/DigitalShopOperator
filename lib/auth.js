import NextAuth from "next-auth";
import Resend from "next-auth/providers/resend";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "./db/index.js";
import { accounts, sessions, users, verificationTokens } from "./db/schema.js";
import { eq, and } from "drizzle-orm";
import { memberships } from "./db/schema.js";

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
        token.role     = membership?.role ?? null;
        token.orgId    = membership?.orgId ?? null;
        token.storeId  = membership?.storeId ?? null;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id      = token.userId;
      session.user.role    = token.role;
      session.user.orgId   = token.orgId;
      session.user.storeId = token.storeId;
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
