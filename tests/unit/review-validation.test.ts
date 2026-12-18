import { describe, expect, it } from "vitest";
import { reviewSchema, reviewStatusSchema } from "@/lib/validation";

const valid = {
  name: "  Ayesha Khan ",
  role: "Parent of an IGCSE student",
  rating: "5",
  message: "Great teaching, my daughter finally enjoys algebra.",
  website: "",
};

describe("reviewSchema", () => {
  it("accepts a valid review and coerces the rating", () => {
    const r = reviewSchema.parse(valid);
    expect(r.rating).toBe(5);
    expect(r.name).toBe("Ayesha Khan");
  });

  it("makes the role optional", () => {
    expect(reviewSchema.parse({ ...valid, role: undefined }).role).toBe("");
  });

  it("rejects a missing or out-of-range rating", () => {
    for (const rating of ["", "0", "6", "3.5"]) {
      expect(reviewSchema.safeParse({ ...valid, rating }).success).toBe(false);
    }
  });

  it("rejects a too-short review and a filled honeypot", () => {
    expect(reviewSchema.safeParse({ ...valid, message: "ok" }).success).toBe(false);
    expect(reviewSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });
});

describe("reviewStatusSchema", () => {
  it("only allows known statuses", () => {
    expect(reviewStatusSchema.safeParse({ id: "3", status: "approved" }).success).toBe(true);
    expect(reviewStatusSchema.safeParse({ id: "3", status: "deleted" }).success).toBe(false);
  });
});
