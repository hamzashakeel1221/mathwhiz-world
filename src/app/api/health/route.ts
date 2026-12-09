import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/db";
import { logger } from "@/lib/logger";

export const dynamic = "force-dynamic";

/**
 * Health check for uptime monitors (UptimeRobot / Better Stack).
 * 200 when the app and MySQL respond, 503 when the database is down.
 */
export async function GET() {
  const started = Date.now();
  let database: "up" | "down" = "down";
  try {
    await getDb().execute(sql`select 1`);
    database = "up";
  } catch (err) {
    logger.error({ err }, "health check: database unreachable");
  }
  const ok = database === "up";
  return NextResponse.json(
    {
      status: ok ? "ok" : "degraded",
      database,
      uptime: Math.round(process.uptime()),
      ms: Date.now() - started,
    },
    { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
