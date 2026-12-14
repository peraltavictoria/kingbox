import { desc, eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { db } from "@/db";
import { avisos, type Aviso } from "@/db/schema";
import type { DatosAviso, DatosAvisoActualizado } from "./validaciones/avisos";

export const listarAvisos = async (): Promise<Aviso[]> =>
  db.select().from(avisos).orderBy(desc(avisos.creadoEn), desc(avisos.orden));

export const listarAvisosPublicos = async (): Promise<Aviso[]> => {
  "use cache";
  cacheTag("avisos");

  return db
    .select()
    .from(avisos)
    .where(eq(avisos.activo, true))
    .orderBy(desc(avisos.creadoEn))
    .limit(6);
};

export const insertarAviso = async (datos: DatosAviso): Promise<Aviso> => {
  const filas = await db
    .insert(avisos)
    .values({
      titulo: datos.titulo,
      texto: datos.texto,
      tipo: datos.tipo,
      fecha: datos.fecha || null,
      imagenClave: datos.imagenClave || null,
      link: datos.link || null,
      activo: datos.activo,
      orden: datos.orden,
    })
    .returning();

  return filas[0];
};

export const modificarAviso = async (
  datos: DatosAvisoActualizado,
): Promise<Aviso | null> => {
  const filas = await db
    .update(avisos)
    .set({
      titulo: datos.titulo,
      texto: datos.texto,
      tipo: datos.tipo,
      fecha: datos.fecha || null,
      imagenClave: datos.imagenClave || null,
      link: datos.link || null,
      activo: datos.activo,
      orden: datos.orden,
    })
    .where(eq(avisos.id, datos.id))
    .returning();

  return filas[0] ?? null;
};

export const eliminarAviso = async (id: string): Promise<Aviso | null> => {
  const filas = await db.delete(avisos).where(eq(avisos.id, id)).returning();

  return filas[0] ?? null;
};
