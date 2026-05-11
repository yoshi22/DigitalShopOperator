export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { authenticateRequest } from "../../../lib/auth/api-auth.js";
import { db } from "../../../lib/db/index.js";
import { monthlyReports, stores } from "../../../lib/db/schema.js";
import { eq, and, desc } from "drizzle-orm";

export async function GET(req) {
  const session = await authenticateRequest(req);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { user } = session;

  const { searchParams } = new URL(req.url);
  const storeId = searchParams.get("storeId");
  const period  = searchParams.get("period"); // "YYYY-MM"

  if (!storeId) {
    return NextResponse.json({ error: "storeId は必須です" }, { status: 400 });
  }

  // Verify store belongs to this org
  const store = await db.query.stores.findFirst({ where: eq(stores.id, storeId) });
  if (!store || store.orgId !== user.orgId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let report;
  if (period) {
    report = await db.query.monthlyReports.findFirst({
      where: and(eq(monthlyReports.storeId, storeId), eq(monthlyReports.period, period)),
    });
  } else {
    report = await db.query.monthlyReports.findFirst({
      where: eq(monthlyReports.storeId, storeId),
      orderBy: [desc(monthlyReports.period)],
    });
  }

  if (!report) {
    return NextResponse.json({ error: "レポートが見つかりません" }, { status: 404 });
  }

  return NextResponse.json({
    period:      report.period,
    kpis:        report.kpis,
    generatedAt: report.createdAt,
  });
}
