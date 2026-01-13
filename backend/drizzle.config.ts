import "dotenv/config";
import type { Config } from "drizzle-kit";

const hasPassword = process.env.DB_PASSWORD && process.env.DB_PASSWORD.length > 0;

export default {
  schema: "./src/infrastructure/database/schema/**/*.ts",
  out: "./src/infrastructure/database/migrations",
  dialect: "mysql",
  dbCredentials: {
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER!,
    ...(hasPassword ? { password: process.env.DB_PASSWORD } : {}),
    database: process.env.DB_NAME!,
  },
} satisfies Config;