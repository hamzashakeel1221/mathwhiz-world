import { describe, expect, it } from "vitest";
import { cn, formatDate, initials } from "@/lib/utils";
import { hashIp } from "@/lib/request";

describe("utils", () => {
  it("joins class names", () => {
    expect(cn("a", false && "b", "c")).toBe("a c");
  });
  it("builds initials", () => {
    expect(initials("O-Level Student")).toBe("OS");
    expect(initials("Samra")).toBe("S");
  });
  it("formats dates in UTC", () => {
    expect(formatDate(new Date(Date.UTC(2026, 0, 5, 9, 30)))).toMatch(/5 Jan 2026/);
  });
  it("hashes IPs without storing them", () => {
    const h = hashIp("203.0.113.9");
    expect(h).toMatch(/^[a-f0-9]{64}$/);
    expect(h).not.toContain("203");
  });
});
