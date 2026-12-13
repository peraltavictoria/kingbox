import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import {
  alumnos,
  clases,
  inscripciones,
  pagos,
  type Alumno,
} from "@/db/schema";
import { obtenerConfiguracion } from "./configuracion";
import { fechaHoyArgentina } from "./vencimiento";
import type { DatosInscripcion } from "./validaciones/inscripcion";

export class ClaseNoDisponible extends Error {
  constructor() {
    super("Alguna de las clases elegidas no está disponible");
    this.name = "ClaseNoDisponible";
  }
}

export const crearSolicitudInscripcion = async (
  datos: DatosInscripcion,
): Promise<Alumno> => {
  const filasClases = await db
    .select({ id: clases.id })
    .from(clases)
    .where(and(inArray(clases.id, datos.clases), eq(clases.activa, true)));

  if (filasClases.length !== datos.clases.length) {
    throw new ClaseNoDisponible();
  }

  const configuracion = await obtenerConfiguracion();

  const filasAlumnos = await db
    .insert(alumnos)
    .values({
      nombre: datos.nombre,
      apellido: datos.apellido,
      email: datos.email,
      telefono: datos.telefono,
      estado: "pendiente",
    })
    .returning();

  const alumno = filasAlumnos[0];

  await db.insert(inscripciones).values(
    datos.clases.map((claseId) => ({
      alumnoId: alumno.id,
      claseId,
    })),
  );

  await db.insert(pagos).values({
    alumnoId: alumno.id,
    tipo: "inscripcion",
    metodo: datos.metodoPago,
    monto: configuracion.montoInscripcion,
    fechaPago: fechaHoyArgentina(),
    comprobanteClave:
      datos.metodoPago === "transferencia"
        ? (datos.comprobanteClave ?? null)
        : null,
    estado: "pendiente",
  });

  return alumno;
};
