import { z } from "zod";

export const idPendienteSchema = z.object({
  id: z.uuid(),
});

export const rechazarPendienteSchema = z.object({
  id: z.uuid(),
  motivo: z.string().trim().max(300).optional().nullable(),
});

export const comprobanteClaveSchema = z.object({
  clave: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .refine(
      (clave) =>
        clave.startsWith("comprobantes/") &&
        clave.length > "comprobantes/".length,
      { message: "Comprobante inválido" },
    ),
});
