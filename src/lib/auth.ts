import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { and, eq, gt, lt } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { hashToken, newSessionToken } from "@/lib/password";

export const SESSION_COOKIE = "mw_admin";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export async function createSession(userId: number) {
  const db = getDb();
  const token = newSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await db.delete(schema.adminSessions).where(lt(schema.adminSessions.expiresAt, new Date()));
  await db.insert(schema.adminSessions).values({ id: hashToken(token), userId, expiresAt });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires: expiresAt,
  });
}

export async function getSessionUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const db = getDb();
  const rows = await db
    .select({ id: schema.adminUsers.id, email: schema.adminUsers.email })
    .from(schema.adminSessions)
    .innerJoin(schema.adminUsers, eq(schema.adminSessions.userId, schema.adminUsers.id))
    .where(
      and(
        eq(schema.adminSessions.id, hashToken(token)),
        gt(schema.adminSessions.expiresAt, new Date()),
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

/** Use at the top of every admin page and admin server action. */
export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  return user;
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await getDb()
      .delete(schema.adminSessions)
      .where(eq(schema.adminSessions.id, hashToken(token)));
  }
  jar.delete(SESSION_COOKIE);
}
