import { asc, eq, inArray } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { db } from "@/db";
import { clases, horarios, type Clase, type Horario } from "@/db/schema";
import type { DatosClase, DatosClaseActualizada } from "./validaciones/clases";

export type ClaseConHorarios = Clase & { horarios: Horario[] };

const agruparHorarios = (
  filasClases: Clase[],
  filasHorarios: Horario[],
): ClaseConHorarios[] =>
  filasClases.map((clase) => ({
    ...clase,
    horarios: filasHorarios.filter((horario) => horario.claseId === clase.id),
  }));

const traerHorarios = async (ids: string[]): Promise<Horario[]> => {
  if (ids.length === 0) {
    return [];
  }

  return db
    .select()
    .from(horarios)
    .where(inArray(horarios.claseId, ids))
    .orderBy(asc(horarios.dia), asc(horarios.horaInicio));
};

const traerHorariosDeClase = async (claseId: string): Promise<Horario[]> =>
  db
    .select()
    .from(horarios)
    .where(eq(horarios.claseId, claseId))
    .orderBy(asc(horarios.dia), asc(horarios.horaInicio));

const insertarHorarios = async (
  claseId: string,
  filasHorarios: DatosClase["horarios"],
) => {
  await db.insert(horarios).values(
    filasHorarios.map((horario) => ({
      claseId,
      dia: horario.dia,
      horaInicio: horario.horaInicio,
      horaFin: horario.horaFin,
    })),
  );
};

export const listarClases = async (): Promise<ClaseConHorarios[]> => {
  const filas = await db
    .select()
    .from(clases)
    .orderBy(asc(clases.orden), asc(clases.nombre));

  const filasHorarios = await traerHorarios(filas.map((fila) => fila.id));

  return agruparHorarios(filas, filasHorarios);
};

export const listarClasesPublicas = async (): Promise<ClaseConHorarios[]> => {
  "use cache";
  cacheTag("clases");

  const filas = await db
    .select()
    .from(clases)
    .where(eq(clases.activa, true))
    .orderBy(asc(clases.orden), asc(clases.nombre));

  const filasHorarios = await traerHorarios(filas.map((fila) => fila.id));

  return agruparHorarios(filas, filasHorarios);
};

export const obtenerClase = async (
  id: string,
): Promise<ClaseConHorarios | null> => {
  const filas = await db
    .select()
    .from(clases)
    .where(eq(clases.id, id))
    .limit(1);

  if (filas.length === 0) {
    return null;
  }

  const filasHorarios = await traerHorariosDeClase(id);

  return { ...filas[0], horarios: filasHorarios };
};

export const insertarClase = async (
  datos: DatosClase,
): Promise<ClaseConHorarios> => {
  const filas = await db
    .insert(clases)
    .values({
      nombre: datos.nombre,
      descripcion: datos.descripcion,
      nivel: datos.nivel,
      imagenClave: datos.imagenClave ?? null,
      activa: datos.activa,
      orden: datos.orden,
    })
    .returning();

  const clase = filas[0];

  await insertarHorarios(clase.id, datos.horarios);

  const filasHorarios = await traerHorariosDeClase(clase.id);

  return { ...clase, horarios: filasHorarios };
};

export const modificarClase = async (
  datos: DatosClaseActualizada,
): Promise<ClaseConHorarios | null> => {
  const filas = await db
    .update(clases)
    .set({
      nombre: datos.nombre,
      descripcion: datos.descripcion,
      nivel: datos.nivel,
      imagenClave: datos.imagenClave ?? null,
      activa: datos.activa,
      orden: datos.orden,
    })
    .where(eq(clases.id, datos.id))
    .returning();

  if (filas.length === 0) {
    return null;
  }

  await db.delete(horarios).where(eq(horarios.claseId, datos.id));
  await insertarHorarios(datos.id, datos.horarios);

  const filasHorarios = await traerHorariosDeClase(datos.id);

  return { ...filas[0], horarios: filasHorarios };
};

export const desactivarClase = async (id: string): Promise<Clase | null> => {
  const filas = await db
    .update(clases)
    .set({ activa: false })
    .where(eq(clases.id, id))
    .returning();

  return filas[0] ?? null;
};
