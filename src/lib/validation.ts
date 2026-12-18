import { z } from "zod";
import { messageStatuses, reviewStatuses } from "@/db/schema";

export const interests = [
  "free-trial",
  "one-to-one",
  "exam-preparation",
  "past-paper-practice",
  "other",
] as const;

export const interestLabels: Record<(typeof interests)[number], string> = {
  "free-trial": "Book a FREE trial class",
  "one-to-one": "One-to-one tuition",
  "exam-preparation": "Exam preparation",
  "past-paper-practice": "Past-paper practice",
  other: "Something else",
};

/** Collapse whitespace and strip control characters before validation. */
const cleanText = (max: number) =>
  z
    .string()
    .transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim())
    .pipe(z.string().max(max));

export const contactSchema = z.object({
  name: cleanText(80).pipe(z.string().min(2, "Please enter your name.")),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Please enter a valid email address.").max(160)),
  interest: z.enum(interests, { error: "Please choose what you're interested in." }),
  message: cleanText(2000).pipe(
    z.string().min(10, "Please write a short message (at least 10 characters)."),
  ),
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const reviewSchema = z.object({
  name: cleanText(80).pipe(z.string().min(2, "Please enter your name.")),
  role: cleanText(80).optional().default(""),
  rating: z.coerce
    .number({ error: "Please choose a rating." })
    .int()
    .min(1, "Please choose a rating.")
    .max(5, "Please choose a rating."),
  message: cleanText(1000).pipe(
    z.string().min(10, "Please write a few words (at least 10 characters)."),
  ),
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().max(0).optional().default(""),
});

export type ReviewInput = z.infer<typeof reviewSchema>;

export const reviewStatusSchema = z.object({
  id: z.coerce.number().int().positive(),
  status: z.enum(reviewStatuses),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email.").max(160)),
  password: z.string().min(1, "Enter your password.").max(200),
});

export const messageStatusSchema = z.object({
  id: z.coerce.number().int().positive(),
  status: z.enum(messageStatuses),
});

export const messageIdSchema = z.object({ id: z.coerce.number().int().positive() });

export type FieldErrors = Partial<Record<string, string>>;

/** First error message per field, for showing next to inputs. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !out[key]) out[key] = issue.message;
  }
  return out;
}
