import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { env } from "@/lib/env";
import { logger } from "@/lib/logger";
import { MemoryRateLimiter, type LimitResult } from "@/lib/memory-rate-limit";

export type LimiterName = "contact" | "review" | "login" | "api";

const rules: Record<LimiterName, { tokens: number; windowSeconds: number }> = {
  contact: { tokens: 5, windowSeconds: 10 * 60 },
  review: { tokens: 3, windowSeconds: 60 * 60 },
  login: { tokens: 5, windowSeconds: 15 * 60 },
  api: { tokens: 60, windowSeconds: 60 },
};

type Limiter = { limit: (key: string) => Promise<LimitResult> };

const limiters = new Map<LimiterName, Limiter>();
let warned = false;

function build(name: LimiterName): Limiter {
  const { tokens, windowSeconds } = rules[name];
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = env();
  if (url && token) {
    const rl = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(tokens, `${windowSeconds} s`),
      prefix: `mathwhiz:rl:${name}`,
      analytics: false,
    });
    return {
      limit: async (key) => {
        const r = await rl.limit(key);
        return { success: r.success, remaining: r.remaining, reset: r.reset };
      },
    };
  }
  if (!warned && process.env.NODE_ENV === "production") {
    logger.warn("Upstash Redis is not configured; using in-memory rate limiting (per instance)");
    warned = true;
  }
  const mem = new MemoryRateLimiter(tokens, windowSeconds * 1000);
  return { limit: async (key) => mem.limit(key) };
}

/** Rate-limit by key (usually a hashed IP). Fails open if Redis is unreachable, and logs it. */
export async function rateLimit(name: LimiterName, key: string): Promise<LimitResult> {
  let limiter = limiters.get(name);
  if (!limiter) {
    limiter = build(name);
    limiters.set(name, limiter);
  }
  try {
    return await limiter.limit(key);
  } catch (err) {
    logger.error({ err, limiter: name }, "rate limiter failed; allowing request");
    return { success: true, remaining: 0, reset: Date.now() };
  }
}
