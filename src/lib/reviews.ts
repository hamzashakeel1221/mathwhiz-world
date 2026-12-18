import "server-only";
import * as Sentry from "@sentry/nextjs";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import type { Review } from "@/db/schema";
import { logger } from "@/lib/logger";
import { rateLimit } from "@/lib/rate-limit";
import { fieldErrors, reviewSchema, type FieldErrors } from "@/lib/validation";

export type ReviewResult =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: FieldErrors }
  | { ok: false; reason: "rate_limited" | "server_error" };

/** Rate limit -> Zod validation -> honeypot -> insert as "pending" for the admin to approve. */
export async function submitReview(raw: unknown, ipHash: string): Promise<ReviewResult> {
  const limit = await rateLimit("review", ipHash);
  if (!limit.success) {
    logger.warn({ ipHash }, "review form rate limited");
    return { ok: false, reason: "rate_limited" };
  }

  const parsed = reviewSchema.safeParse(raw);
  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.path[0] === "website")) {
      logger.info({ ipHash }, "review honeypot triggered");
      return { ok: true };
    }
    return { ok: false, reason: "invalid", errors: fieldErrors(parsed.error) };
  }

  const { name, role, rating, message } = parsed.data;
  try {
    await getDb().insert(schema.reviews).values({ name, role, rating, message, ipHash });
    logger.info({ rating }, "review submitted");
    return { ok: true };
  } catch (err) {
    logger.error({ err }, "failed to save review");
    Sentry.captureException(err);
    return { ok: false, reason: "server_error" };
  }
}

/** Approved reviews, newest first. Returns [] if the database is unreachable so the page still renders. */
export async function approvedReviews(limit = 50): Promise<Review[]> {
  try {
    return await getDb()
      .select()
      .from(schema.reviews)
      .where(eq(schema.reviews.status, "approved"))
      .orderBy(desc(schema.reviews.createdAt))
      .limit(limit);
  } catch (err) {
    logger.error({ err }, "failed to load approved reviews");
    return [];
  }
}
