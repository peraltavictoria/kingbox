export const TIPOS_FOTO = ["image/jpeg", "image/png", "image/webp"] as const;

export const TAMANIO_MAX_FOTO = 5 * 1024 * 1024;

export const TIPOS_COMPROBANTE = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
] as const;

export const TAMANIO_MAX_COMPROBANTE = 10 * 1024 * 1024;

export const EXTENSION_POR_TIPO: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};
