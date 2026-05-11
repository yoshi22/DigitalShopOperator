export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { authenticateRequest } from "../../../../lib/auth/api-auth.js";
import { db } from "../../../../lib/db/index.js";
import { devices } from "../../../../lib/db/schema.js";
import { eq, and } from "drizzle-orm";

export async function POST(req) {
  const session = await authenticateRequest(req);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let expoPushToken, platform, appVersion;
  try {
    ({ expoPushToken, platform, appVersion } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!expoPushToken || !platform) {
    return NextResponse.json({ error: "expoPushToken と platform は必須です" }, { status: 400 });
  }

  if (!["ios", "android"].includes(platform)) {
    return NextResponse.json({ error: "platform は ios または android" }, { status: 400 });
  }

  // Upsert device record
  await db.insert(devices).values({
    userId:        session.user.id,
    expoPushToken,
    platform,
    appVersion:    appVersion ?? null,
    lastSeenAt:    new Date(),
  }).onConflictDoUpdate({
    target: [devices.userId, devices.expoPushToken],
    set: {
      platform,
      appVersion:  appVersion ?? null,
      lastSeenAt:  new Date(),
    },
  });

  return NextResponse.json({ ok: true });
}
