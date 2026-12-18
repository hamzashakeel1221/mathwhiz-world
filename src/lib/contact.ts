import "server-only";
import * as Sentry from "@sentry/nextjs";
import { getDb, schema } from "@/db";
import { logger } from "@/lib/logger";
import { rateLimit } from "@/lib/rate-limit";
import { contactSchema, fieldErrors, type FieldErrors } from "@/lib/validation";

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: FieldErrors }
  | { ok: false; reason: "rate_limited" | "server_error" };

/**
 * Shared by the contact Server Action and the /api/contact route:
 * rate limit -> Zod validation -> honeypot -> insert through Drizzle (parameterised SQL).
 */
export async function submitContact(raw: unknown, ipHash: string): Promise<ContactResult> {
  const limit = await rateLimit("contact", ipHash);
  if (!limit.success) {
    logger.warn({ ipHash }, "contact form rate limited");
    return { ok: false, reason: "rate_limited" };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    // A filled honeypot means a bot: pretend it worked and store nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) {
      logger.info({ ipHash }, "contact honeypot triggered");
      return { ok: true };
    }
    return { ok: false, reason: "invalid", errors: fieldErrors(parsed.error) };
  }

  const { name, email, interest, message } = parsed.data;
  try {
    await getDb().insert(schema.contactMessages).values({ name, email, interest, message, ipHash });
    logger.info({ interest }, "contact message saved");
    return { ok: true };
  } catch (err) {
    logger.error({ err }, "failed to save contact message");
    Sentry.captureException(err);
    return { ok: false, reason: "server_error" };
  }
}
