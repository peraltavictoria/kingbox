import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as esquema from "./schema";

const cadenaConexion = process.env.DATABASE_URL;

if (!cadenaConexion) {
  throw new Error("Falta DATABASE_URL en el entorno");
}

const cliente = neon(cadenaConexion);

export const db = drizzle(cliente, { schema: esquema });
