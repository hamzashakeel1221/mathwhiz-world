/** True when running inside Cloudflare Workers (deployed with OpenNext). */
export const isCloudflareWorker = () =>
  typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";
