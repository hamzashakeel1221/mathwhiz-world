"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { createSession, destroySession, requireAdmin } from "@/lib/auth";
import { env } from "@/lib/env";
import { logger } from "@/lib/logger";
import { hashPassword, safeEqual, verifyPassword } from "@/lib/password";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp, hashIp } from "@/lib/request";
import {
  fieldErrors,
  loginSchema,
  messageIdSchema,
  messageStatusSchema,
  reviewStatusSchema,
  type FieldErrors,
} from "@/lib/validation";

export type LoginState = { error?: string; errors?: FieldErrors };

const GENERIC = "Incorrect email or password.";

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ipHash = hashIp(await clientIp());
  const limit = await rateLimit("login", ipHash);
  if (!limit.success) {
    logger.warn({ ipHash }, "admin login rate limited");
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { email, password } = parsed.data;

  let userId: number | null = null;
  try {
    const db = getDb();
    const [user] = await db
      .select()
      .from(schema.adminUsers)
      .where(eq(schema.adminUsers.email, email))
      .limit(1);

    if (user) {
      if (await verifyPassword(password, user.passwordHash)) userId = user.id;
    } else {
      // First sign-in: create the admin from ADMIN_EMAIL / ADMIN_PASSWORD if no admin exists yet.
      const { ADMIN_EMAIL, ADMIN_PASSWORD } = env();
      const existing = await db
        .select({ id: schema.adminUsers.id })
        .from(schema.adminUsers)
        .limit(1);
      if (
        existing.length === 0 &&
        ADMIN_EMAIL &&
        ADMIN_PASSWORD &&
        email === ADMIN_EMAIL.toLowerCase() &&
        safeEqual(password, ADMIN_PASSWORD)
      ) {
        const [res] = await db
          .insert(schema.adminUsers)
          .values({ email, passwordHash: await hashPassword(password) })
          .$returningId();
        userId = res?.id ?? null;
        logger.info("bootstrap admin account created");
      }
    }
    if (userId === null) {
      logger.warn({ ipHash }, "admin login failed");
      return { error: GENERIC };
    }
    await createSession(userId);
  } catch (err) {
    logger.error({ err }, "admin login error");
    return { error: "Sign-in is unavailable right now. Please try again later." };
  }
  logger.info({ userId }, "admin signed in");
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function setMessageStatus(formData: FormData) {
  await requireAdmin();
  const parsed = messageStatusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });
  if (!parsed.success) return;
  await getDb()
    .update(schema.contactMessages)
    .set({ status: parsed.data.status })
    .where(eq(schema.contactMessages.id, parsed.data.id));
  revalidatePath("/admin");
}

export async function deleteMessage(formData: FormData) {
  const user = await requireAdmin();
  const parsed = messageIdSchema.safeParse({ id: formData.get("id") });
  if (!parsed.success) return;
  await getDb().delete(schema.contactMessages).where(eq(schema.contactMessages.id, parsed.data.id));
  logger.info({ userId: user.id, messageId: parsed.data.id }, "contact message deleted");
  revalidatePath("/admin");
}

export async function setReviewStatus(formData: FormData) {
  const user = await requireAdmin();
  const parsed = reviewStatusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });
  if (!parsed.success) return;
  await getDb()
    .update(schema.reviews)
    .set({ status: parsed.data.status })
    .where(eq(schema.reviews.id, parsed.data.id));
  logger.info(
    { userId: user.id, reviewId: parsed.data.id, status: parsed.data.status },
    "review status changed",
  );
  revalidatePath("/admin/reviews");
  revalidatePath("/success-stories");
}

export async function deleteReview(formData: FormData) {
  const user = await requireAdmin();
  const parsed = messageIdSchema.safeParse({ id: formData.get("id") });
  if (!parsed.success) return;
  await getDb().delete(schema.reviews).where(eq(schema.reviews.id, parsed.data.id));
  logger.info({ userId: user.id, reviewId: parsed.data.id }, "review deleted");
  revalidatePath("/admin/reviews");
  revalidatePath("/success-stories");
}
