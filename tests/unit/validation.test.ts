import { describe, expect, it } from "vitest";
import { contactSchema, fieldErrors, loginSchema, messageStatusSchema } from "@/lib/validation";

const valid = {
  name: "Ayesha Khan",
  email: "Parent@Example.com ",
  interest: "free-trial",
  message: "My son is in Year 9 (IGCSE) and needs help with algebra.",
  website: "",
};

describe("contactSchema", () => {
  it("accepts a valid submission and normalises the email", () => {
    const r = contactSchema.parse(valid);
    expect(r.email).toBe("parent@example.com");
    expect(r.name).toBe("Ayesha Khan");
  });

  it("rejects a bad email with a readable message", () => {
    const r = contactSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error).email).toMatch(/valid email/i);
  });

  it("rejects unknown interests (no free-text values reach MySQL)", () => {
    expect(contactSchema.safeParse({ ...valid, interest: "DROP TABLE" }).success).toBe(false);
  });

  it("requires a meaningful message and caps its length", () => {
    expect(contactSchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(false);
  });

  it("strips control characters and trims whitespace", () => {
    const r = contactSchema.parse({ ...valid, name: "  Sam\u0000ra  " });
    expect(r.name).toBe("Samra");
  });

  it("flags a filled honeypot", () => {
    const r = contactSchema.safeParse({ ...valid, website: "http://spam.example" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0]?.path[0]).toBe("website");
  });
});

describe("loginSchema", () => {
  it("lower-cases the email", () => {
    expect(loginSchema.parse({ email: "ADMIN@Site.com", password: "x" }).email).toBe(
      "admin@site.com",
    );
  });
  it("rejects empty passwords", () => {
    expect(loginSchema.safeParse({ email: "a@b.co", password: "" }).success).toBe(false);
  });
});

describe("messageStatusSchema", () => {
  it("coerces ids from form data and limits statuses", () => {
    expect(messageStatusSchema.parse({ id: "12", status: "contacted" })).toEqual({
      id: 12,
      status: "contacted",
    });
    expect(messageStatusSchema.safeParse({ id: "-1", status: "new" }).success).toBe(false);
    expect(messageStatusSchema.safeParse({ id: "1", status: "deleted" }).success).toBe(false);
  });
});
