import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { isCloudflareWorker } from "@/lib/runtime";

/** Best-effort client IP from proxy headers. */
export async function clientIp(): Promise<string> {
  const h = await headers();
  // On Cloudflare Workers this header is set by Cloudflare itself, so visitors can't spoof it.
  const cf = isCloudflareWorker() ? h.get("cf-connecting-ip") : null;
  if (cf) return cf;
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || h.get("x-real-ip") || "unknown";
}

/** We never store raw IPs: only a salted SHA-256, which is enough for rate limiting and abuse checks. */
export function hashIp(ip: string): string {
  const salt = process.env.IP_HASH_SALT ?? "mathwhiz-world";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}
