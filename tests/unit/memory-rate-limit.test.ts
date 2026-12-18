import { describe, expect, it } from "vitest";
import { MemoryRateLimiter } from "@/lib/memory-rate-limit";

describe("MemoryRateLimiter", () => {
  it("allows up to the limit, then blocks until the window slides", () => {
    let now = 1_000;
    const rl = new MemoryRateLimiter(3, 60_000, () => now);
    expect(rl.limit("ip").success).toBe(true);
    expect(rl.limit("ip").success).toBe(true);
    const third = rl.limit("ip");
    expect(third).toMatchObject({ success: true, remaining: 0 });
    const blocked = rl.limit("ip");
    expect(blocked.success).toBe(false);
    expect(blocked.reset).toBe(61_000);

    now = 61_001;
    expect(rl.limit("ip").success).toBe(true);
  });

  it("tracks keys independently", () => {
    const rl = new MemoryRateLimiter(1, 60_000, () => 0);
    expect(rl.limit("a").success).toBe(true);
    expect(rl.limit("a").success).toBe(false);
    expect(rl.limit("b").success).toBe(true);
  });
});
