import { z } from "zod";

const clasesSchema = z
  .array(z.uuid())
  .min(1)
  .max(10)
  .refine((ids) => new Set(ids).size === ids.length, {
    message: "Hay clases repetidas",
  });

export const inscripcionSchema = z
  .object({
    nombre: z.string().trim().min(1).max(80),
    apellido: z.string().trim().min(1).max(80),
    email: z.email().max(120),
    telefono: z
      .string()
      .trim()
      .min(6)
      .max(30)
      .regex(/^[0-9+()\s-]+$/, "Teléfono inválido"),
    clases: clasesSchema,
    metodoPago: z.enum(["efectivo", "transferencia"]),
    comprobanteClave: z.string().trim().max(200).nullable().optional(),
  })
  .superRefine((datos, contexto) => {
    if (datos.metodoPago !== "transferencia") {
      return;
    }

    if (!datos.comprobanteClave) {
      contexto.addIssue({
        code: "custom",
        path: ["comprobanteClave"],
        message: "El comprobante es obligatorio para transferencia",
      });
      return;
    }

    if (!datos.comprobanteClave.startsWith("comprobantes/")) {
      contexto.addIssue({
        code: "custom",
        path: ["comprobanteClave"],
        message: "Comprobante inválido",
      });
    }
  });

export type DatosInscripcion = z.infer<typeof inscripcionSchema>;
