"use server";

import {
  ClaseNoDisponible,
  crearSolicitudInscripcion,
} from "@/lib/inscripciones";
import { crearUrlSubida, generarClave } from "@/lib/r2";
import { comprobanteSchema } from "@/lib/validaciones/archivos";
import { inscripcionSchema } from "@/lib/validaciones/inscripcion";

export const firmarSubidaComprobante = async (datos: unknown) => {
  const resultado = comprobanteSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  try {
    const clave = generarClave({
      carpeta: "comprobantes",
      tipo: resultado.data.tipo,
    });
    const url = await crearUrlSubida({
      clave,
      tipo: resultado.data.tipo,
      bucket: "privado",
    });

    return { ok: true, url, clave };
  } catch {
    return {
      ok: false,
      errores: { general: ["No se pudo preparar la subida"] },
    };
  }
};

export const enviarInscripcion = async (datos: unknown) => {
  const resultado = inscripcionSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  try {
    const alumno = await crearSolicitudInscripcion(resultado.data);
    return { ok: true, alumnoId: alumno.id };
  } catch (error) {
    if (error instanceof ClaseNoDisponible) {
      return { ok: false, errores: { clases: [error.message] } };
    }

    return {
      ok: false,
      errores: { general: ["No se pudo enviar la inscripción"] },
    };
  }
};
