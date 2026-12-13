import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import {
  alumnos,
  clases,
  inscripciones,
  pagos,
  type Alumno,
  type Pago,
} from "@/db/schema";
import { obtenerConfiguracion } from "./configuracion";
import { fechaHoyArgentina } from "./vencimiento";

export type Pendiente = {
  alumno: Alumno;
  clases: { id: string; nombre: string }[];
  pago: Pago | null;
};

export const listarPendientes = async (): Promise<Pendiente[]> => {
  const filasAlumnos = await db
    .select()
    .from(alumnos)
    .where(eq(alumnos.estado, "pendiente"))
    .orderBy(asc(alumnos.creadoEn));

  const ids = filasAlumnos.map((fila) => fila.id);

  if (ids.length === 0) {
    return [];
  }

  const filasClases = await db
    .select({
      alumnoId: inscripciones.alumnoId,
      id: clases.id,
      nombre: clases.nombre,
    })
    .from(inscripciones)
    .innerJoin(clases, eq(inscripciones.claseId, clases.id))
    .where(inArray(inscripciones.alumnoId, ids));

  const filasPagos = await db
    .select()
    .from(pagos)
    .where(and(inArray(pagos.alumnoId, ids), eq(pagos.tipo, "inscripcion")))
    .orderBy(desc(pagos.creadoEn));

  return filasAlumnos.map((alumno) => ({
    alumno,
    clases: filasClases
      .filter((fila) => fila.alumnoId === alumno.id)
      .map((fila) => ({ id: fila.id, nombre: fila.nombre })),
    pago: filasPagos.find((pago) => pago.alumnoId === alumno.id) ?? null,
  }));
};

export const aceptarPendiente = async (id: string): Promise<Alumno | null> => {
  const filasAlumno = await db
    .select()
    .from(alumnos)
    .where(and(eq(alumnos.id, id), eq(alumnos.estado, "pendiente")))
    .limit(1);

  if (filasAlumno.length === 0) {
    return null;
  }

  const filasPago = await db
    .select()
    .from(pagos)
    .where(and(eq(pagos.alumnoId, id), eq(pagos.tipo, "inscripcion")))
    .orderBy(desc(pagos.creadoEn))
    .limit(1);

  if (filasPago.length === 0) {
    return null;
  }

  const pagoInscripcion = filasPago[0];
  const configuracion = await obtenerConfiguracion();

  const actualizados = await db
    .update(alumnos)
    .set({ estado: "activo", aceptadoEn: new Date(), motivoRechazo: null })
    .where(eq(alumnos.id, id))
    .returning();

  await db
    .update(pagos)
    .set({ estado: "confirmado" })
    .where(eq(pagos.id, pagoInscripcion.id));

  await db.insert(pagos).values({
    alumnoId: id,
    tipo: "cuota",
    metodo: pagoInscripcion.metodo,
    monto: configuracion.cuotaMensual,
    fechaPago: fechaHoyArgentina(),
    estado: "confirmado",
  });

  return actualizados[0];
};

export const rechazarPendiente = async (opciones: {
  id: string;
  motivo?: string | null;
}): Promise<Alumno | null> => {
  const actualizados = await db
    .update(alumnos)
    .set({
      estado: "rechazado",
      motivoRechazo: opciones.motivo?.trim() || null,
    })
    .where(and(eq(alumnos.id, opciones.id), eq(alumnos.estado, "pendiente")))
    .returning();

  if (actualizados.length === 0) {
    return null;
  }

  await db
    .update(pagos)
    .set({ estado: "rechazado" })
    .where(
      and(
        eq(pagos.alumnoId, opciones.id),
        eq(pagos.tipo, "inscripcion"),
        eq(pagos.estado, "pendiente"),
      ),
    );

  return actualizados[0];
};
