import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { alumnos, pagos, type Pago } from "@/db/schema";
import type { DatosPago } from "./validaciones/pagos";

export type PagoConAlumno = Pago & {
  alumno: { id: string; nombre: string; apellido: string };
};

export const listarPagos = async (opciones?: {
  alumnoId?: string;
}): Promise<PagoConAlumno[]> => {
  const consulta = db
    .select({
      pago: pagos,
      alumnoNombre: alumnos.nombre,
      alumnoApellido: alumnos.apellido,
    })
    .from(pagos)
    .innerJoin(alumnos, eq(pagos.alumnoId, alumnos.id));

  const filas = opciones?.alumnoId
    ? await consulta
        .where(eq(pagos.alumnoId, opciones.alumnoId))
        .orderBy(desc(pagos.fechaPago), desc(pagos.creadoEn))
    : await consulta.orderBy(desc(pagos.fechaPago), desc(pagos.creadoEn));

  return filas.map((fila) => ({
    ...fila.pago,
    alumno: {
      id: fila.pago.alumnoId,
      nombre: fila.alumnoNombre,
      apellido: fila.alumnoApellido,
    },
  }));
};

export const obtenerUltimaCuotaConfirmada = async (
  alumnoId: string,
): Promise<string | null> => {
  const filas = await db
    .select({ fechaPago: pagos.fechaPago })
    .from(pagos)
    .where(
      and(
        eq(pagos.alumnoId, alumnoId),
        eq(pagos.tipo, "cuota"),
        eq(pagos.estado, "confirmado"),
      ),
    )
    .orderBy(desc(pagos.fechaPago))
    .limit(1);

  return filas[0]?.fechaPago ?? null;
};

export const insertarPago = async (datos: DatosPago): Promise<Pago> => {
  const filas = await db
    .insert(pagos)
    .values({
      alumnoId: datos.alumnoId,
      tipo: datos.tipo,
      metodo: datos.metodo,
      monto: datos.monto,
      fechaPago: datos.fechaPago,
      comprobanteClave:
        datos.metodo === "transferencia"
          ? (datos.comprobanteClave ?? null)
          : null,
      estado: "confirmado",
    })
    .returning();

  return filas[0];
};

export const confirmarPago = async (id: string): Promise<Pago | null> => {
  const filas = await db
    .update(pagos)
    .set({ estado: "confirmado" })
    .where(and(eq(pagos.id, id), eq(pagos.estado, "pendiente")))
    .returning();

  return filas[0] ?? null;
};

export const rechazarPago = async (id: string): Promise<Pago | null> => {
  const filas = await db
    .update(pagos)
    .set({ estado: "rechazado" })
    .where(and(eq(pagos.id, id), eq(pagos.estado, "pendiente")))
    .returning();

  return filas[0] ?? null;
};
