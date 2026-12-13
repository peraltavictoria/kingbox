import { z } from "zod";

const PATRON_HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

const horarioSchema = z
  .object({
    dia: z.number().int().min(0).max(6),
    horaInicio: z.string().regex(PATRON_HORA),
    horaFin: z.string().regex(PATRON_HORA),
  })
  .refine((horario) => horario.horaFin > horario.horaInicio, {
    message: "La hora de fin debe ser posterior a la de inicio",
    path: ["horaFin"],
  });

export const claseSchema = z.object({
  nombre: z.string().trim().min(1).max(80),
  descripcion: z.string().trim().min(1).max(500),
  nivel: z.string().trim().min(1).max(60),
  orden: z.number().int().min(0),
  activa: z.boolean().default(true),
  imagenClave: z.string().trim().max(200).nullable().optional(),
  horarios: z.array(horarioSchema).min(1),
});

export const actualizarClaseSchema = claseSchema.extend({
  id: z.uuid(),
});

export const idClaseSchema = z.object({
  id: z.uuid(),
});

export type DatosClase = z.infer<typeof claseSchema>;
export type DatosClaseActualizada = z.infer<typeof actualizarClaseSchema>;
