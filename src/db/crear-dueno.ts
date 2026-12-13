import { config } from "dotenv";

config({ path: ".env.local" });

const ejecutar = async () => {
  const { db } = await import("./index");
  const { cuentas, usuarios } = await import("./schema");
  const { hashPassword } = await import("better-auth/crypto");
  const { eq } = await import("drizzle-orm");

  const email = process.env.DUENO_EMAIL;
  const clave = process.env.DUENO_PASSWORD;
  const nombre = process.env.DUENO_NOMBRE ?? "Dueño";

  if (!email || !clave) {
    throw new Error("Faltan DUENO_EMAIL y DUENO_PASSWORD en .env.local");
  }

  if (clave.length < 8) {
    throw new Error("DUENO_PASSWORD debe tener al menos 8 caracteres");
  }

  const existentes = await db
    .select({ id: usuarios.id })
    .from(usuarios)
    .where(eq(usuarios.email, email))
    .limit(1);

  if (existentes.length > 0) {
    console.log("El dueño ya existe");
    return;
  }

  const ahora = new Date();
  const idUsuario = crypto.randomUUID();
  const hashClave = await hashPassword(clave);

  await db.insert(usuarios).values({
    id: idUsuario,
    name: nombre,
    email,
    emailVerified: true,
    createdAt: ahora,
    updatedAt: ahora,
  });

  await db.insert(cuentas).values({
    id: crypto.randomUUID(),
    accountId: idUsuario,
    providerId: "credential",
    userId: idUsuario,
    password: hashClave,
    createdAt: ahora,
    updatedAt: ahora,
  });

  console.log("Dueño creado");
};

ejecutar().catch((error) => {
  console.error(error);
  process.exit(1);
});
