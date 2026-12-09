import { NextResponse, type NextRequest } from "next/server";
import { submitContact } from "@/lib/contact";
import { hashIp } from "@/lib/request";

export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;

/** JSON endpoint for the contact form (same validation and rate limit as the Server Action). */
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ ok: false, reason: "forbidden" }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, reason: "unsupported_media_type" }, { status: 415 });
  }
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, reason: "too_large" }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid_json" }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const result = await submitContact(body, hashIp(ip));
  const status = result.ok
    ? 201
    : result.reason === "invalid"
      ? 422
      : result.reason === "rate_limited"
        ? 429
        : 500;
  return NextResponse.json(result, { status });
}
