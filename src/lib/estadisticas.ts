import { asc, count, eq, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { alumnos, clases, inscripciones, pagos } from "@/db/schema";
import { obtenerUltimasCuotas } from "./alumnos";
import {
  calcularEstadoPago,
  calcularVencimiento,
  fechaHoyArgentina,
  ultimosMeses,
  ZONA_HORARIA,
} from "./vencimiento";

const MESES_GRAFICOS = 6;

export type TarjetasEstadisticas = {
  activos: number;
  pagados: number;
  impagos: number;
  pendientes: number;
  baja: number;
};

export type DonaEstadisticas = {
  estado: "pagado" | "impago" | "pendiente" | "baja";
  total: number;
};

export type InscripcionesPorMes = { mes: string; total: number };

export type PagosPorMes = {
  mes: string;
  efectivo: number;
  transferencia: number;
};

export type AlumnosPorClase = { id: string; nombre: string; total: number };

export type Estadisticas = {
  tarjetas: TarjetasEstadisticas;
  dona: DonaEstadisticas[];
  inscripcionesPorMes: InscripcionesPorMes[];
  pagosPorMes: PagosPorMes[];
  alumnosPorClase: AlumnosPorClase[];
};

export const obtenerEstadisticas = async (): Promise<Estadisticas> => {
  const hoy = fechaHoyArgentina();
  const meses = ultimosMeses({ cantidad: MESES_GRAFICOS, hoy });

  const filasAlumnos = await db
    .select({ id: alumnos.id, estado: alumnos.estado })
    .from(alumnos)
    .where(ne(alumnos.estado, "rechazado"));

  const idsActivos = filasAlumnos
    .filter((fila) => fila.estado === "activo")
    .map((fila) => fila.id);
  const ultimasCuotas = await obtenerUltimasCuotas(idsActivos);

  const pagados = idsActivos.filter((id) => {
    const vencimiento = calcularVencimiento(ultimasCuotas.get(id) ?? null);
    return calcularEstadoPago({ vencimiento, hoy }) === "pagado";
  }).length;

  const activos = idsActivos.length;
  const pendientes = filasAlumnos.filter(
    (fila) => fila.estado === "pendiente",
  ).length;
  const baja = filasAlumnos.filter((fila) => fila.estado === "baja").length;
  const impagos = activos - pagados;

  const filasInscripciones = await db
    .select({
      mes: sql<string>`to_char(${inscripciones.creadoEn} AT TIME ZONE ${ZONA_HORARIA}, 'YYYY-MM')`,
      total: count(),
    })
    .from(inscripciones)
    .innerJoin(alumnos, eq(inscripciones.alumnoId, alumnos.id))
    .where(ne(alumnos.estado, "rechazado"))
    .groupBy(sql`1`);

  const inscripcionesPorMes = meses.map((mes) => ({
    mes,
    total: filasInscripciones.find((fila) => fila.mes === mes)?.total ?? 0,
  }));

  const filasPagos = await db
    .select({
      mes: sql<string>`to_char(${pagos.fechaPago}, 'YYYY-MM')`,
      metodo: pagos.metodo,
      total: count(),
    })
    .from(pagos)
    .where(eq(pagos.estado, "confirmado"))
    .groupBy(sql`1`, pagos.metodo);

  const pagosPorMes = meses.map((mes) => ({
    mes,
    efectivo:
      filasPagos.find((fila) => fila.mes === mes && fila.metodo === "efectivo")
        ?.total ?? 0,
    transferencia:
      filasPagos.find(
        (fila) => fila.mes === mes && fila.metodo === "transferencia",
      )?.total ?? 0,
  }));

  const filasClases = await db
    .select({
      id: clases.id,
      nombre: clases.nombre,
      total: sql<number>`count(${alumnos.id}) filter (where ${alumnos.estado} = 'activo')`,
    })
    .from(clases)
    .leftJoin(inscripciones, eq(inscripciones.claseId, clases.id))
    .leftJoin(alumnos, eq(inscripciones.alumnoId, alumnos.id))
    .where(eq(clases.activa, true))
    .groupBy(clases.id, clases.nombre, clases.orden)
    .orderBy(asc(clases.orden));

  return {
    tarjetas: { activos, pagados, impagos, pendientes, baja },
    dona: [
      { estado: "pagado", total: pagados },
      { estado: "impago", total: impagos },
      { estado: "pendiente", total: pendientes },
      { estado: "baja", total: baja },
    ],
    inscripcionesPorMes,
    pagosPorMes,
    alumnosPorClase: filasClases.map((fila) => ({
      id: fila.id,
      nombre: fila.nombre,
      total: Number(fila.total),
    })),
  };
};
