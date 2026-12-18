// Applies the SQL migrations in ./drizzle using only runtime dependencies,
// so it also works inside the production Docker image: `node scripts/migrate.mjs`
import { drizzle } from "drizzle-orm/mysql2";
import { migrate } from "drizzle-orm/mysql2/migrator";
import mysql from "mysql2/promise";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}

const connection = await mysql.createConnection({ uri: url, multipleStatements: true });
try {
  await migrate(drizzle(connection), {
    migrationsFolder: new URL("../drizzle", import.meta.url).pathname,
  });
  console.warn("Migrations applied");
} finally {
  await connection.end();
}
