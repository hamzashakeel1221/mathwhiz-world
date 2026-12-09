import { expect, test } from "@playwright/test";

test("pages send security headers and a nonce-based CSP", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["strict-transport-security"]).toContain("max-age=");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["content-security-policy"]).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
  expect(h["x-powered-by"]).toBeUndefined();
});

test("admin area redirects to sign-in when logged out", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
});

test("contact API validates input with Zod", async ({ request }) => {
  const res = await request.post("/api/contact", {
    data: { name: "x", email: "bad", interest: "nope", message: "short" },
  });
  expect(res.status()).toBe(422);
  const body = await res.json();
  expect(body.reason).toBe("invalid");
  expect(Object.keys(body.errors)).toEqual(
    expect.arrayContaining(["name", "email", "interest", "message"]),
  );
});

test("contact API rejects cross-origin posts", async ({ request }) => {
  const res = await request.post("/api/contact", {
    headers: { origin: "https://evil.example" },
    data: {},
  });
  expect(res.status()).toBe(403);
});

test("health endpoint reports the database", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.ok()).toBe(true);
  expect(await res.json()).toMatchObject({ status: "ok", database: "up" });
});
