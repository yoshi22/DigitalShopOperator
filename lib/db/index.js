import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema.js";

// neon() doesn't connect at import time — the actual HTTP request happens on first query.
// DATABASE_URL must be set in the runtime environment; build-time analysis is safe because
// all routes that touch the DB use `export const dynamic = 'force-dynamic'`.
const sql = neon(process.env.DATABASE_URL ?? "postgresql://user:password@localhost/dbname");

export const db = drizzle(sql, { schema });
