export type LimitResult = { success: boolean; remaining: number; reset: number };

/**
 * Sliding-window-log limiter kept in memory. Used when Upstash Redis isn't configured
 * (local development, tests). It only protects a single server instance.
 */
export class MemoryRateLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private readonly tokens: number,
    private readonly windowMs: number,
    private readonly now: () => number = Date.now,
  ) {}

  limit(key: string): LimitResult {
    const now = this.now();
    const windowStart = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((t) => t > windowStart);
    const oldest = recent[0] ?? now;
    if (recent.length >= this.tokens) {
      this.hits.set(key, recent);
      return { success: false, remaining: 0, reset: oldest + this.windowMs };
    }
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 10_000) this.prune(windowStart);
    return { success: true, remaining: this.tokens - recent.length, reset: oldest + this.windowMs };
  }

  private prune(windowStart: number) {
    for (const [k, v] of this.hits) {
      if (!v.some((t) => t > windowStart)) this.hits.delete(k);
    }
  }
}
