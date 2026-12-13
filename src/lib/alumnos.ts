import { and, asc, eq, exists, ilike, inArray, or, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  alumnos,
  inscripciones,
  clases,
  pagos,
  type Alumno,
} from "@/db/schema";
import type { FiltrosAlumnos } from "./validaciones/alumnos";
import {
  calcularEstadoPago,
  calcularVencimiento,
  fechaHoyArgentina,
  type EstadoPago,
} from "./vencimiento";

export type FilaAlumno = {
  alumno: Alumno;
  clases: { id: string; nombre: string }[];
  ultimaCuota: string | null;
  vencimiento: string | null;
  estadoPago: EstadoPago | null;
  estadoMostrado: Alumno["estado"] | EstadoPago;
};

export type PaginaAlumnos = {
  filas: FilaAlumno[];
  total: number;
  pagina: number;
  porPagina: number;
  totalPaginas: number;
};

export const obtenerUltimasCuotas = async (
  ids: string[],
): Promise<Map<string, string>> => {
  if (ids.length === 0) {
    return new Map();
  }

  const filas = await db
    .select({
      alumnoId: pagos.alumnoId,
      ultimaCuota: sql<string | null>`max(${pagos.fechaPago})`,
    })
    .from(pagos)
    .where(
      and(
        inArray(pagos.alumnoId, ids),
        eq(pagos.tipo, "cuota"),
        eq(pagos.estado, "confirmado"),
      ),
    )
    .groupBy(pagos.alumnoId);

  return new Map(
    filas
      .filter((fila) => fila.ultimaCuota !== null)
      .map((fila) => [fila.alumnoId, fila.ultimaCuota as string]),
  );
};

const obtenerClases = async (
  ids: string[],
): Promise<Map<string, { id: string; nombre: string }[]>> => {
  if (ids.length === 0) {
    return new Map();
  }

  const filas = await db
    .select({
      alumnoId: inscripciones.alumnoId,
      id: clases.id,
      nombre: clases.nombre,
    })
    .from(inscripciones)
    .innerJoin(clases, eq(inscripciones.claseId, clases.id))
    .where(inArray(inscripciones.alumnoId, ids))
    .orderBy(asc(clases.orden));

  const mapa = new Map<string, { id: string; nombre: string }[]>();

  for (const fila of filas) {
    const acumulado = mapa.get(fila.alumnoId) ?? [];
    acumulado.push({ id: fila.id, nombre: fila.nombre });
    mapa.set(fila.alumnoId, acumulado);
  }

  return mapa;
};

export const darDeBaja = async (id: string): Promise<Alumno | null> => {
  const filas = await db
    .update(alumnos)
    .set({ estado: "baja", bajaEn: new Date() })
    .where(and(eq(alumnos.id, id), eq(alumnos.estado, "activo")))
    .returning();

  return filas[0] ?? null;
};

export const listarAlumnos = async (
  filtros: FiltrosAlumnos,
): Promise<PaginaAlumnos> => {
  const condiciones = [];
  const busqueda = filtros.busqueda;
  const filtroPorEstado = filtros.estado;

  if (busqueda) {
    const patron = `%${busqueda}%`;
    condiciones.push(
      or(
        ilike(alumnos.nombre, patron),
        ilike(alumnos.apellido, patron),
        ilike(alumnos.email, patron),
        ilike(sql`${alumnos.nombre} || ' ' || ${alumnos.apellido}`, patron),
      ),
    );
  }

  if (filtros.claseId) {
    condiciones.push(
      exists(
        db
          .select({ id: inscripciones.id })
          .from(inscripciones)
          .where(
            and(
              eq(inscripciones.alumnoId, alumnos.id),
              eq(inscripciones.claseId, filtros.claseId),
            ),
          ),
      ),
    );
  }

  if (filtroPorEstado === "pagado" || filtroPorEstado === "impago") {
    condiciones.push(eq(alumnos.estado, "activo"));
  } else if (filtroPorEstado !== "todos") {
    condiciones.push(eq(alumnos.estado, filtroPorEstado));
  }

  const candidatos = await db
    .select()
    .from(alumnos)
    .where(condiciones.length > 0 ? and(...condiciones) : undefined)
    .orderBy(asc(alumnos.apellido), asc(alumnos.nombre));

  const hoy = fechaHoyArgentina();
  const candidatoIds = candidatos.map((alumno) => alumno.id);
  const ultimasCuotas = await obtenerUltimasCuotas(candidatoIds);

  const conEstado = candidatos.map((alumno) => {
    const ultimaCuota = ultimasCuotas.get(alumno.id) ?? null;
    const vencimiento = calcularVencimiento(ultimaCuota);
    const estadoPago = calcularEstadoPago({ vencimiento, hoy });

    return { alumno, ultimaCuota, vencimiento, estadoPago };
  });

  const filtrados =
    filtroPorEstado === "pagado" || filtroPorEstado === "impago"
      ? conEstado.filter(
          (fila) => (fila.estadoPago ?? "impago") === filtroPorEstado,
        )
      : conEstado;

  const total = filtrados.length;
  const totalPaginas = Math.max(1, Math.ceil(total / filtros.porPagina));
  const pagina = Math.min(filtros.pagina, totalPaginas);
  const desde = (pagina - 1) * filtros.porPagina;
  const paginaFilas = filtrados.slice(desde, desde + filtros.porPagina);
  const paginaIds = paginaFilas.map((fila) => fila.alumno.id);
  const clasesPorAlumno = await obtenerClases(paginaIds);

  const filas = paginaFilas.map((fila) => ({
    ...fila,
    clases: clasesPorAlumno.get(fila.alumno.id) ?? [],
    estadoMostrado:
      fila.alumno.estado === "activo"
        ? (fila.estadoPago ?? "impago")
        : fila.alumno.estado,
  }));

  return {
    filas,
    total,
    pagina,
    porPagina: filtros.porPagina,
    totalPaginas,
  };
};
