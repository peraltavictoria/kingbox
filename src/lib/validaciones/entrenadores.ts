import { z } from "zod";

export const entrenadorSchema = z.object({
  nombre: z.string().trim().min(1).max(80),
  especialidad: z.string().trim().min(1).max(80),
  orden: z.number().int().min(0),
  activo: z.boolean().default(true),
  fotoClave: z.string().trim().max(200).nullable().optional(),
});

export const actualizarEntrenadorSchema = entrenadorSchema.extend({
  id: z.uuid(),
});

export const idEntrenadorSchema = z.object({
  id: z.uuid(),
});

export type DatosEntrenador = z.infer<typeof entrenadorSchema>;
export type DatosEntrenadorActualizado = z.infer<
  typeof actualizarEntrenadorSchema
>;
