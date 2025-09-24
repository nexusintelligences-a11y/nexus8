import { defineConfig } from "drizzle-kit";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL, ensure the database is provisioned");
}

// Fix URL encoding issues for Supabase
let databaseUrl = process.env.DATABASE_DIRECT_URL || process.env.DATABASE_URL;
if (databaseUrl && databaseUrl.includes('230723Davi#b')) {
  databaseUrl = databaseUrl.replace('230723Davi#b', '230723Davi%23b');
}

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
