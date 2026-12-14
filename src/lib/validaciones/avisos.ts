import { z } from "zod";

export const TIPOS_AVISO = ["clase", "torneo", "evento", "aviso"] as const;

export const avisoSchema = z.object({
  titulo: z.string().trim().min(1).max(120),
  texto: z.string().trim().min(1).max(1000),
  tipo: z.enum(TIPOS_AVISO),
  fecha: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable()
    .optional()
    .or(z.literal("")),
  link: z
    .string()
    .trim()
    .url()
    .max(300)
    .nullable()
    .optional()
    .or(z.literal("")),
  imagenClave: z.string().trim().max(200).nullable().optional(),
  activo: z.boolean().default(true),
  orden: z.number().int().min(0),
});

export const actualizarAvisoSchema = avisoSchema.extend({
  id: z.uuid(),
});

export const idAvisoSchema = z.object({
  id: z.uuid(),
});

export type DatosAviso = z.infer<typeof avisoSchema>;
export type DatosAvisoActualizado = z.infer<typeof actualizarAvisoSchema>;
