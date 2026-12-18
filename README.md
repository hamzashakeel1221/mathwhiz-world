# MathWhiz World Academy

Website for **MathWhiz World Academy**: personalised one-to-one online Maths tuition for Year 4 – 11 (O-Level, IGCSE, GCSE, Edexcel, AQA, Cambridge Checkpoint), founded by Samra.

Pages: Home · About Us · Our Services · Curricula · Success Stories · FAQs · Contact Us, plus a small admin inbox at `/admin` for contact-form messages.

## Stack

| Area             | Tooling                                                                                                                                                                                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Framework        | Next.js 16 (App Router, Server Actions) + React 19 + TypeScript (`strict`, `noUncheckedIndexedAccess`)                                                                                                                                                 |
| Styling          | Tailwind CSS 4, `prettier-plugin-tailwindcss` for class sorting, Lucide icons, self-hosted fonts                                                                                                                                                       |
| Database         | MySQL 8 via **Drizzle ORM** + `mysql2` connection pool (typed schema, SQL migrations, parameterised queries)                                                                                                                                           |
| Validation       | **Zod** on every form and API request (`src/lib/validation.ts`)                                                                                                                                                                                        |
| Security         | Nonce-based CSP, HSTS, X-Frame-Options and more (`src/lib/security-headers.ts`, `next.config.ts`, `src/proxy.ts`); **Upstash** rate limiting on the contact form, the admin login and the API; scrypt password hashes; hashed session tokens; honeypot |
| Logging & errors | **Pino** JSON logs, **Sentry** for browser and server errors                                                                                                                                                                                           |
| Tests            | **Vitest** unit tests, **Playwright** E2E (desktop + mobile, real MySQL)                                                                                                                                                                               |
| Quality gates    | ESLint (`eslint-config-next`), Prettier, **Husky + lint-staged** pre-commit, **GitHub Actions** CI, **CodeQL**, **Dependabot**, `npm audit`, optional **SonarQube**                                                                                    |
| Live-site checks | **OWASP ZAP** baseline + **Mozilla Observatory** workflow, `/api/health` for **UptimeRobot / Better Stack**                                                                                                                                            |
| Backups          | `scripts/backup-mysql.sh` (daily `mysqldump` cron, gzip, retention)                                                                                                                                                                                    |

## Run it locally

Requirements: Node 22+, and MySQL 8 (or Docker).

```bash
npm install                       # also installs the Husky git hooks
cp .env.example .env.local        # fill in DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD
docker compose up -d mysql        # or use your own MySQL
npm run db:migrate                # creates the tables
npm run dev                       # http://localhost:3000
```

Pretty logs in development: `npm run dev | npx pino-pretty`.

Admin: open `/admin/login` and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`. The first successful sign-in creates the admin account (password stored as a scrypt hash).

## Scripts

| Command                           | What it does                                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| `npm run dev` / `build` / `start` | Develop, build, serve                                                                             |
| `npm run typecheck`               | `tsc --noEmit` (strict)                                                                           |
| `npm run lint` / `lint:fix`       | ESLint, zero warnings allowed                                                                     |
| `npm run format` / `format:check` | Prettier (+ Tailwind class sorting)                                                               |
| `npm test` / `test:coverage`      | Vitest unit tests                                                                                 |
| `npm run test:e2e`                | Playwright E2E against the production build (`npm run build` first; needs MySQL + admin env vars) |
| `npm run check`                   | typecheck + lint + format check + unit tests                                                      |
| `npm run db:generate`             | New SQL migration after editing `src/db/schema.ts`                                                |
| `npm run db:migrate`              | Apply migrations (drizzle-kit)                                                                    |
| `npm run db:migrate:prod`         | Apply migrations with runtime deps only (used by the Docker image)                                |
| `npm run db:backup`               | One-off MySQL backup to `./backups`                                                               |
| `npm run audit`                   | `npm audit` on production dependencies                                                            |

The pre-commit hook runs ESLint + Prettier on staged files and a full type check, so a commit with lint or type errors is refused.

## Project layout

```
src/
  app/(site)/          public pages (home, about, services, curricula, success-stories, faqs, contact)
  app/admin/           login + inbox (server actions, session checked on every request)
  app/api/             /api/health (uptime) and /api/contact (JSON)
  components/          layout, sections, forms, ui
  db/                  Drizzle schema + pooled connection
  lib/                 env, logger, validation, rate limiting, auth, security headers, content
  proxy.ts             per-request CSP nonce + admin gate
drizzle/               SQL migrations
e2e/                   Playwright tests
tests/unit/            Vitest tests
scripts/               migrate, backup, restore
docs/OPERATIONS.md     deploying, monitoring, security scanning, backups
```

Most text lives in `src/lib/content.ts` and `src/lib/site.ts` (contact details, socials, founder). To show the founder's photo, put it in `public/images/` and set `site.founder.photo`.

## Deploying

See **[docs/OPERATIONS.md](docs/OPERATIONS.md)** for hosting, environment variables, Sentry, Upstash, uptime monitoring, ZAP/Observatory, SonarQube and backups.
