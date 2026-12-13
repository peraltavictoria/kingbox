import { z } from "zod";
import {
  TAMANIO_MAX_COMPROBANTE,
  TAMANIO_MAX_FOTO,
  TIPOS_COMPROBANTE,
  TIPOS_FOTO,
} from "../archivos";

export const fotoSchema = z.object({
  tipo: z.enum(TIPOS_FOTO),
  tamanio: z.number().int().positive().max(TAMANIO_MAX_FOTO),
});

export const comprobanteSchema = z.object({
  tipo: z.enum(TIPOS_COMPROBANTE),
  tamanio: z.number().int().positive().max(TAMANIO_MAX_COMPROBANTE),
});

export type ArchivoFoto = z.infer<typeof fotoSchema>;
export type ArchivoComprobante = z.infer<typeof comprobanteSchema>;
