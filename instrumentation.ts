import type { Instrumentation } from "next";
import { isCloudflareWorker } from "./src/lib/runtime";

// Sentry's Node SDK can't load inside Cloudflare Workers. There, server errors go to the
// Worker's logs (Cloudflare dashboard > Workers > mathwhiz-world > Logs); browser errors still
// reach Sentry through instrumentation-client.ts.
export async function register() {
  if (isCloudflareWorker()) return;
  if (process.env.NEXT_RUNTIME === "nodejs") await import("./sentry.server.config");
  if (process.env.NEXT_RUNTIME === "edge") await import("./sentry.edge.config");
}

export const onRequestError: Instrumentation.onRequestError = async (...args) => {
  if (isCloudflareWorker()) return;
  const Sentry = await import("@sentry/nextjs");
  Sentry.captureRequestError(...args);
};
