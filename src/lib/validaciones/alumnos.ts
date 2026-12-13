import { z } from "zod";

export const estadosFiltro = [
  "todos",
  "pendiente",
  "activo",
  "baja",
  "rechazado",
  "pagado",
  "impago",
] as const;

export const filtrosAlumnosSchema = z.object({
  busqueda: z.string().trim().max(100).default(""),
  claseId: z.preprocess(
    (valor) => (valor === "" || valor === null ? undefined : valor),
    z.uuid().optional(),
  ),
  estado: z.enum(estadosFiltro).default("todos"),
  pagina: z.coerce.number().int().min(1).default(1),
  porPagina: z.coerce.number().int().min(1).max(50).default(10),
});

export type FiltrosAlumnos = z.infer<typeof filtrosAlumnosSchema>;
export type EstadoFiltro = (typeof estadosFiltro)[number];
