import { describe, expect, it } from "vitest";
import { buildCsp, staticSecurityHeaders } from "@/lib/security-headers";

describe("security headers", () => {
  it("builds a strict nonce-based CSP for production", () => {
    const csp = buildCsp("abc123", false);
    expect(csp).toContain("script-src 'self' 'nonce-abc123' 'strict-dynamic'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("upgrade-insecure-requests");
    expect(csp).not.toContain("unsafe-eval");
  });

  it("only relaxes eval in development", () => {
    expect(buildCsp("n", true)).toContain("'unsafe-eval'");
  });

  it("sets HSTS, frame and sniffing protection", () => {
    const keys = staticSecurityHeaders.map((h) => h.key);
    expect(keys).toEqual(
      expect.arrayContaining([
        "Strict-Transport-Security",
        "X-Frame-Options",
        "X-Content-Type-Options",
      ]),
    );
  });
});
