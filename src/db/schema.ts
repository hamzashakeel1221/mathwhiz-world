import {
  int,
  tinyint,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  index,
  uniqueIndex,
} from "drizzle-orm/mysql-core";

export const messageStatuses = ["new", "contacted", "closed"] as const;

export const contactMessages = mysqlTable(
  "contact_messages",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 80 }).notNull(),
    email: varchar("email", { length: 160 }).notNull(),
    interest: varchar("interest", { length: 40 }).notNull(),
    message: text("message").notNull(),
    status: mysqlEnum("status", messageStatuses).notNull().default("new"),
    ipHash: varchar("ip_hash", { length: 64 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    index("contact_messages_created_idx").on(t.createdAt),
    index("contact_messages_status_idx").on(t.status),
  ],
);

export const adminUsers = mysqlTable(
  "admin_users",
  {
    id: int("id").autoincrement().primaryKey(),
    email: varchar("email", { length: 160 }).notNull(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [uniqueIndex("admin_users_email_idx").on(t.email)],
);

export const adminSessions = mysqlTable(
  "admin_sessions",
  {
    /** SHA-256 of the session token. The raw token only lives in the user's cookie. */
    id: varchar("id", { length: 64 }).primaryKey(),
    userId: int("user_id")
      .notNull()
      .references(() => adminUsers.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("admin_sessions_user_idx").on(t.userId)],
);

export const reviewStatuses = ["pending", "approved", "rejected"] as const;

/** Reviews visitors submit on the site. Only "approved" ones are shown publicly. */
export const reviews = mysqlTable(
  "reviews",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 80 }).notNull(),
    /** Who they are, e.g. "Parent of an IGCSE student". */
    role: varchar("role", { length: 80 }).notNull().default(""),
    rating: tinyint("rating").notNull(),
    message: text("message").notNull(),
    status: mysqlEnum("status", reviewStatuses).notNull().default("pending"),
    ipHash: varchar("ip_hash", { length: 64 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("reviews_status_created_idx").on(t.status, t.createdAt)],
);

export type Review = typeof reviews.$inferSelect;
export type ReviewStatus = (typeof reviewStatuses)[number];

export type ContactMessage = typeof contactMessages.$inferSelect;
export type NewContactMessage = typeof contactMessages.$inferInsert;
export type MessageStatus = (typeof messageStatuses)[number];
