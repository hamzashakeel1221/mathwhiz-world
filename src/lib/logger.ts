import "server-only";
import pino from "pino";

/**
 * Structured JSON logger for route handlers, server actions and server components.
 * In development pipe the output through pino-pretty: `npm run dev | npx pino-pretty`.
 */
export const logger = pino({
  level: process.env.LOG_LEVEL ?? (process.env.NODE_ENV === "production" ? "info" : "debug"),
  base: { app: "mathwhiz-world", env: process.env.NODE_ENV },
  timestamp: pino.stdTimeFunctions.isoTime,
  redact: {
    paths: ["password", "*.password", "token", "*.token", "headers.cookie", "email", "*.email"],
    censor: "[redacted]",
  },
});

export type Logger = typeof logger;
