import type { DefaultSession } from "next-auth";

type AppRole = "operator" | "owner";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string | null;
      role?: AppRole | null;
      orgId?: string | null;
      storeId?: string | null;
    } & DefaultSession["user"];
  }

  interface User {
    role?: AppRole | null;
    orgId?: string | null;
    storeId?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string | null;
    role?: AppRole | null;
    orgId?: string | null;
    storeId?: string | null;
  }
}
