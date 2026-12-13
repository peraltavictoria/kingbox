import { z } from "zod";

export const configuracionSchema = z.object({
  cuotaMensual: z.number().int().min(0),
  montoInscripcion: z.number().int().min(0),
  aliasTransferencia: z.string().trim().min(1).max(100),
  titular: z.string().trim().min(1).max(100),
});

export type DatosConfiguracion = z.infer<typeof configuracionSchema>;
