// Vercel Cron: runs on 1st of month at 9am JST — 0 9 1 * *
// Aggregates prior month KPIs per store and emails the owner
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { db } from "../../../../lib/db/index";
import { stores, storeSettings, memberships, users, monthlyReports } from "../../../../lib/db/schema";
import { isNotNull, eq } from "drizzle-orm";
import { aggregateMonthlyKpis } from "../../../../lib/reports/aggregate";
import { notifyMonthlyReport } from "../../../../lib/notifications/send";

type NotifyPrefs = {
  monthly_report?: boolean;
};

export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Previous month
  const now = new Date();
  const prevMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));

  const allStores = await db.query.stores.findMany({
    where: isNotNull(stores.gbpLocationId),
    with: { settings: true },
  });

  const results = [];

  for (const store of allStores) {
    try {
      const kpis = await aggregateMonthlyKpis(store.id, prevMonthStart);

      // Upsert report
      await db.insert(monthlyReports).values({
        storeId: store.id,
        period:  kpis.period,
        kpis,
      }).onConflictDoUpdate({
        target: [monthlyReports.storeId, monthlyReports.period],
        set:    { kpis, createdAt: new Date() },
      });

      // Notify owner if they opted in
      const notifyPrefs = (store.settings?.notifyPrefs ?? {}) as NotifyPrefs;
      if (notifyPrefs.monthly_report !== false) {
        // Find owner members of this store's org
        const ownerMembers = await db.query.memberships.findMany({
          where: eq(memberships.orgId, store.orgId),
          with: { user: true },
        });
        const owners = ownerMembers.filter((m) => m.role === "owner");

        for (const m of owners) {
          if (m.user?.email) {
            await notifyMonthlyReport({
              to:        m.user.email,
              storeName: store.name,
              period:    kpis.period,
              kpis,
            }).catch(() => {}); // don't fail the whole cron on email error
          }
        }
      }

      results.push({ storeId: store.id, period: kpis.period, status: "ok" });
    } catch (err) {
      results.push({ storeId: store.id, error: err instanceof Error ? err.message : "Unknown error" });
    }
  }

  return NextResponse.json({ ok: true, results });
}
