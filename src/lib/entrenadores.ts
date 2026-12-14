import { asc, eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { db } from "@/db";
import { entrenadores, type Entrenador } from "@/db/schema";
import type {
  DatosEntrenador,
  DatosEntrenadorActualizado,
} from "./validaciones/entrenadores";

export const listarEntrenadores = async (): Promise<Entrenador[]> =>
  db
    .select()
    .from(entrenadores)
    .orderBy(asc(entrenadores.orden), asc(entrenadores.nombre));

export const listarEntrenadoresPublicos = async (): Promise<Entrenador[]> => {
  "use cache";
  cacheTag("entrenadores");

  return db
    .select()
    .from(entrenadores)
    .where(eq(entrenadores.activo, true))
    .orderBy(asc(entrenadores.orden), asc(entrenadores.nombre));
};

export const insertarEntrenador = async (
  datos: DatosEntrenador,
): Promise<Entrenador> => {
  const filas = await db
    .insert(entrenadores)
    .values({
      nombre: datos.nombre,
      especialidad: datos.especialidad,
      fotoClave: datos.fotoClave ?? null,
      orden: datos.orden,
      activo: datos.activo,
    })
    .returning();

  return filas[0];
};

export const modificarEntrenador = async (
  datos: DatosEntrenadorActualizado,
): Promise<Entrenador | null> => {
  const filas = await db
    .update(entrenadores)
    .set({
      nombre: datos.nombre,
      especialidad: datos.especialidad,
      fotoClave: datos.fotoClave ?? null,
      orden: datos.orden,
      activo: datos.activo,
    })
    .where(eq(entrenadores.id, datos.id))
    .returning();

  return filas[0] ?? null;
};

export const desactivarEntrenador = async (
  id: string,
): Promise<Entrenador | null> => {
  const filas = await db
    .update(entrenadores)
    .set({ activo: false })
    .where(eq(entrenadores.id, id))
    .returning();

  return filas[0] ?? null;
};
