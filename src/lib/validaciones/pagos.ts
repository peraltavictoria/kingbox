import { z } from "zod";

const comprobanteClaveSchema = z
  .string()
  .trim()
  .max(200)
  .refine((clave) => clave.startsWith("comprobantes/"), {
    message: "Comprobante inválido",
  });

export const registrarPagoSchema = z.object({
  alumnoId: z.uuid(),
  tipo: z.enum(["inscripcion", "cuota"]),
  metodo: z.enum(["efectivo", "transferencia"]),
  monto: z.number().int().positive().max(100000000),
  fechaPago: z.iso.date(),
  comprobanteClave: comprobanteClaveSchema.optional().nullable(),
});

export const idPagoSchema = z.object({
  id: z.uuid(),
});

export type DatosPago = z.infer<typeof registrarPagoSchema>;
