import { z } from "zod";

export const cambiarContrasenaSchema = z.object({
  contrasenaActual: z.string().min(1, "Ingresá tu contraseña actual").max(128),
  contrasenaNueva: z
    .string()
    .min(8, "La contraseña nueva debe tener al menos 8 caracteres")
    .max(128),
});
