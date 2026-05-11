import { db } from "../db/index.js";
import { devices } from "../db/schema.js";
import { eq } from "drizzle-orm";

/**
 * Send an Expo push notification to all devices registered for a user.
 * Errors are swallowed so push failures never break the calling flow.
 */
export async function sendPushToUser(userId, { title, body, data = {} }) {
  let userDevices;
  try {
    userDevices = await db.query.devices.findMany({ where: eq(devices.userId, userId) });
  } catch {
    return;
  }
  if (!userDevices.length) return;

  const messages = userDevices.map(d => ({
    to:    d.expoPushToken,
    sound: "default",
    title,
    body,
    data,
  }));

  try {
    const res = await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        "Content-Type":   "application/json",
        "Accept-encoding": "gzip, deflate",
        Accept:            "application/json",
      },
      body: JSON.stringify(messages),
    });
    if (!res.ok) {
      console.error("Expo push error:", await res.text());
    }
  } catch (err) {
    console.error("Expo push network error:", err.message);
  }
}
