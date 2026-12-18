import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pages that read the database are rendered on every request (always up to date after admin edits).
// Pre-rendered static pages are served straight from Cloudflare's static assets.
const config = defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

// `npm run cf-build` runs the OpenNext build, which calls `next build` itself.
// (`npm run build` stays a plain `next build` for the Docker image and CI.)
// Webpack, not Turbopack: OpenNext doesn't yet copy every Turbopack server chunk (the
// instrumentation hook failed to load with Turbopack output).
const openNextConfig = { ...config, buildCommand: "npx next build --webpack" };

export default openNextConfig;
