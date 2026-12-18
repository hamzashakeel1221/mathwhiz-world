import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { env } from "@/lib/env";
import { isCloudflareWorker } from "@/lib/runtime";
import * as schema from "./schema";

type Db = MySql2Database<typeof schema>;

// Reuse one pool across hot reloads in development and across requests in production,
// so traffic spikes queue for a free connection instead of opening new ones
// (which is what causes MySQL "Too many connections").
const globalForDb = globalThis as unknown as { mysqlPool?: mysql.Pool; db?: Db };

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super("DATABASE_URL is not set");
    this.name = "DatabaseNotConfiguredError";
  }
}

// On Cloudflare Workers a socket belongs to the request that opened it, so a pool can't be shared
// across requests. Each request gets its own small pool through Hyperdrive, which keeps the real
// connections to MySQL warm and pooled on Cloudflare's side.
const workerDbs = new WeakMap<object, Db>();

function getWorkerDb(): Db {
  const { env: cfEnv, ctx } = getCloudflareContext();
  const cached = workerDbs.get(ctx);
  if (cached) return cached;
  const hyperdrive = (cfEnv as { HYPERDRIVE?: { connectionString: string } }).HYPERDRIVE;
  const uri = hyperdrive?.connectionString ?? env().DATABASE_URL;
  if (!uri) throw new DatabaseNotConfiguredError();
  const pool = mysql.createPool({
    uri,
    connectionLimit: 3,
    waitForConnections: true,
    connectTimeout: 10_000,
    timezone: "Z",
    // Workers don't allow eval(); mysql2 otherwise compiles row parsers with it.
    disableEval: true,
  });
  const db = drizzle(pool, { schema, mode: "default" });
  workerDbs.set(ctx, db);
  return db;
}

export function getPool(): mysql.Pool {
  if (globalForDb.mysqlPool) return globalForDb.mysqlPool;
  const { DATABASE_URL, DB_POOL_LIMIT } = env();
  if (!DATABASE_URL) throw new DatabaseNotConfiguredError();
  globalForDb.mysqlPool = mysql.createPool({
    uri: DATABASE_URL,
    connectionLimit: DB_POOL_LIMIT,
    maxIdle: DB_POOL_LIMIT,
    idleTimeout: 60_000,
    queueLimit: 100,
    waitForConnections: true,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10_000,
    connectTimeout: 10_000,
    timezone: "Z",
  });
  return globalForDb.mysqlPool;
}

export function getDb(): Db {
  if (isCloudflareWorker()) return getWorkerDb();
  if (globalForDb.db) return globalForDb.db;
  globalForDb.db = drizzle(getPool(), { schema, mode: "default" });
  return globalForDb.db;
}

export { schema };
