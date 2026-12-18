"use server";

import { submitReview, type ReviewResult } from "@/lib/reviews";
import { clientIp, hashIp } from "@/lib/request";

export type ReviewState = ReviewResult | { ok: null };

export async function sendReview(_prev: ReviewState, formData: FormData): Promise<ReviewState> {
  const raw = {
    name: formData.get("name") ?? "",
    role: formData.get("role") ?? "",
    rating: formData.get("rating") ?? "",
    message: formData.get("message") ?? "",
    website: formData.get("website") ?? "",
  };
  return submitReview(raw, hashIp(await clientIp()));
}
