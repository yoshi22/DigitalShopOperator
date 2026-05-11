import { NextResponse } from "next/server";
import type { ZodSchema } from "zod";

export function jsonError(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

export async function parseJsonBody<T>(
  req: Request,
  schema: ZodSchema<T>,
): Promise<{ data: T; response: null } | { data: null; response: NextResponse }> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return { data: null, response: jsonError("Invalid JSON", 400) };
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return { data: null, response: jsonError("Invalid request body", 400) };
  }

  return { data: parsed.data, response: null };
}
