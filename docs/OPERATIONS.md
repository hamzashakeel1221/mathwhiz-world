# Operations guide

## 1. Hosting

The site is a standard Node.js server (`output: "standalone"`) that needs a MySQL 8 database, so it runs on any Node or Docker host:

- **Docker / VPS** (Hostinger, DigitalOcean, Hetzner, …): `docker build -t mathwhiz .` then run it with the environment variables below. The container applies pending migrations on start, then serves on port 3000. Put it behind a reverse proxy with HTTPS (Caddy or Nginx), or Cloudflare in front of it.
- **Railway / Render / Fly.io**: deploy from GitHub using the `Dockerfile`, and attach a MySQL database (Railway and Aiven offer one).
- **Vercel**: works as-is. Use a hosted MySQL (Aiven, PlanetScale, TiDB Cloud, Railway) and set `DB_POOL_LIMIT` low (e.g. 3), because each serverless instance has its own pool.

### Cloudflare Workers (current production host)

The site runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare). Workers can't hold a MySQL pool between requests, so the database is reached through **Cloudflare Hyperdrive**, which keeps pooled connections to MySQL on Cloudflare's side.

1. **Hyperdrive**: Cloudflare dashboard > Workers & Pages > Hyperdrive > Create configuration, type MySQL, pointing at the production database. Put its ID in `wrangler.jsonc` (`hyperdrive[0].id`). At runtime the app uses `env.HYPERDRIVE.connectionString`; `DATABASE_URL` is only a fallback.
2. **Workers Builds** (Workers > `mathwhiz-world` > Settings > Build):
   - Build command: `npm run cf-build`
   - Deploy command: `node scripts/migrate.mjs && npx opennextjs-cloudflare deploy`
   - Build variables: `DATABASE_URL` (used only to apply migrations during the deploy), plus the public `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_SENTRY_DSN`.
3. **Runtime variables and secrets** (Settings > Variables and Secrets): the table below, except `DATABASE_URL` and `DB_POOL_LIMIT`, which Hyperdrive replaces.
4. Local check of the Worker build: `docker compose up -d mysql`, `npm run db:migrate`, then `npm run cf-preview` (uses `localConnectionString` from `wrangler.jsonc` and secrets from `.dev.vars`).

Notes: server-side Sentry is off inside Workers (its Node SDK can't load there); server errors appear in the Worker's Logs tab, and browser errors still go to Sentry. The client IP comes from `cf-connecting-ip`.

### Environment variables

| Name                                                 | Required    | Notes                                                                                                                                                                                                                       |
| ---------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                                       | yes         | `mysql://user:password@host:3306/db` (URL-encode special characters in the password). For a hosted database add TLS: `?ssl={"rejectUnauthorized":true}`. A local MySQL 8 without TLS needs `?allowPublicKeyRetrieval=true`. |
| `DB_POOL_LIMIT`                                      | no          | Max pooled connections per instance (default 10). Keep `instances × limit` below MySQL's `max_connections`.                                                                                                                 |
| `NEXT_PUBLIC_SITE_URL`                               | yes         | Public URL, used for canonical links, sitemap and Open Graph                                                                                                                                                                |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`                      | yes         | First admin account (password 10+ chars)                                                                                                                                                                                    |
| `IP_HASH_SALT`                                       | yes         | Long random string; IPs are stored only as salted hashes                                                                                                                                                                    |
| `LOG_LEVEL`                                          | no          | Pino level, default `info`                                                                                                                                                                                                  |
| `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN`               | recommended | From your Sentry project. Leave empty to disable Sentry.                                                                                                                                                                    |
| `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN`  | optional    | Build-time only, to upload source maps                                                                                                                                                                                      |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | recommended | Without them rate limits are kept in memory per instance                                                                                                                                                                    |

## 2. Database

- **Pooling**: `src/db/index.ts` creates one `mysql2` pool per process (`connectionLimit = DB_POOL_LIMIT`, queued waits, keep-alive, idle timeout), reused across requests and hot reloads. That prevents "Too many connections" under traffic.
- **SQL injection**: all queries go through Drizzle's query builder (parameterised). Input is validated with Zod before it reaches the database.
- **Schema changes**: edit `src/db/schema.ts` → `npm run db:generate` → commit the new file in `drizzle/` → it is applied on the next deploy (`npm run db:migrate` or the Docker start command).

### Backups

`scripts/backup-mysql.sh` makes a consistent `mysqldump --single-transaction`, gzips it, verifies the archive, and deletes backups older than `BACKUP_RETENTION_DAYS` (default 14). The password is passed through a temporary option file, never on the command line.

```cron
# crontab -e  (daily at 02:30)
30 2 * * * cd /srv/mathwhiz-world && set -a && . ./.env && set +a && ./scripts/backup-mysql.sh >> /var/log/mathwhiz-backup.log 2>&1
```

Copy the `backups/` folder off the server too (e.g. `rclone` to Google Drive or S3). If your host offers automated snapshots (Railway, Aiven, DigitalOcean managed MySQL), turn them on as a second layer.

Restore: `./scripts/restore-mysql.sh backups/<file>.sql.gz`.

## 3. Logging and monitoring

- **Pino**: JSON logs to stdout from server actions, API routes and auth (`src/lib/logger.ts`). Emails, passwords, tokens and cookies are redacted. Your host's log viewer (or Better Stack Logs) can ingest stdout directly.
- **Sentry**: create a free Next.js project at sentry.io, copy the DSN into `SENTRY_DSN` and `NEXT_PUBLIC_SENTRY_DSN`. Browser events are sent through the same-origin `/monitoring` tunnel, so the CSP and ad-blockers don't drop them. Errors are captured from `instrumentation.ts` (server requests), `error.tsx`, `global-error.tsx` and failed database writes.
- **Uptime**: in UptimeRobot (or Better Stack Uptime), add an HTTP(s) monitor for `https://<your-domain>/api/health` every 5 minutes (1–3 minutes on Better Stack). It returns `200 {"status":"ok","database":"up"}`, or `503` when MySQL is unreachable, so it catches database outages as well as the site being down. Add an email/WhatsApp/Telegram alert contact.

## 4. Security

| Layer                                                                                                                                                                        | Where                                                       |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| HTTP headers (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP)                                                                                | `next.config.ts` → `src/lib/security-headers.ts`            |
| Content-Security-Policy with a per-request nonce + `strict-dynamic`                                                                                                          | `src/proxy.ts`                                              |
| Input validation (forms + API)                                                                                                                                               | Zod, `src/lib/validation.ts`                                |
| Rate limiting: contact 5 / 10 min, login 5 / 15 min per IP                                                                                                                   | `@upstash/ratelimit`, `src/lib/rate-limit.ts`               |
| Admin auth: scrypt hashes, random session tokens (only SHA-256 stored), httpOnly + SameSite=Strict + Secure cookie, 12 h expiry, checked in MySQL on every admin page/action | `src/lib/auth.ts`, `src/lib/password.ts`                    |
| Bot protection on the contact form                                                                                                                                           | honeypot + rate limit                                       |
| Dependency scanning (SCA)                                                                                                                                                    | `npm audit` in CI + Dependabot (`.github/dependabot.yml`)   |
| Static analysis (SAST)                                                                                                                                                       | CodeQL (`.github/workflows/codeql.yml`), optional SonarQube |
| Live scanning (DAST)                                                                                                                                                         | `.github/workflows/security-scan.yml`                       |

### Upstash Redis

Create a free Redis database at console.upstash.com, open **REST API**, and copy `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` into the host's environment. Without them the app falls back to an in-memory limiter (fine for one instance, not shared between instances).

### OWASP ZAP and Mozilla Observatory

Set the repository **variable** `SITE_URL` (GitHub → Settings → Secrets and variables → Actions → Variables) to the live URL. The _Live site security scan_ workflow then runs weekly and on demand:

- **ZAP baseline** (passive, safe for production) opens or updates a GitHub issue with its findings. Tune noisy rules in `.zap/rules.tsv`.
- **Mozilla Observatory** prints the grade in the run summary and warns below B+.

You can also run them by hand: `docker run -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t https://<site>` and https://developer.mozilla.org/en-US/observatory.

### SonarQube

- **Self-hosted (free Community Edition)**: `docker compose --profile sonar up -d`, open http://localhost:9000 (admin/admin), create a project with key `mathwhiz-world`, generate a token, then run `npm run test:coverage` and `docker run --rm --network host -e SONAR_HOST_URL=http://localhost:9000 -e SONAR_TOKEN=<token> -v "$PWD:/usr/src" sonarsource/sonar-scanner-cli`.
- **In CI**: add repository secrets `SONAR_TOKEN` and `SONAR_HOST_URL` (your SonarQube server, or `https://sonarcloud.io` with `sonar.organization` added to `sonar-project.properties`). The CI job scans automatically once the token exists.

## 5. CI/CD

`.github/workflows/ci.yml` runs on every push and pull request:

1. **quality**: `tsc` (strict), ESLint, Prettier check, Vitest with coverage, `npm audit`, SonarQube (when configured).
2. **e2e**: MySQL 8.4 service → migrations → production build → Playwright on desktop and mobile Chrome.

`codeql.yml` runs CodeQL's security-extended queries on pushes, PRs and weekly. Dependabot opens grouped update PRs weekly; CI checks them before you merge.
