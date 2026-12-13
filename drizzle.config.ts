import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: ".env.local" });

const cadenaConexion = process.env.DATABASE_URL;

if (!cadenaConexion) {
  throw new Error("Falta DATABASE_URL en .env.local");
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: cadenaConexion,
  },
});
