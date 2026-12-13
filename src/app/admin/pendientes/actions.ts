"use server";

import { revalidatePath } from "next/cache";
import {
  aceptarPendiente as aceptarPendienteRepo,
  rechazarPendiente as rechazarPendienteRepo,
} from "@/lib/pendientes";
import { crearUrlLectura } from "@/lib/r2";
import { exigirDueno } from "@/lib/sesion";
import {
  comprobanteClaveSchema,
  idPendienteSchema,
  rechazarPendienteSchema,
} from "@/lib/validaciones/pendientes";

const revalidarPendientes = () => {
  revalidatePath("/admin/pendientes");
  revalidatePath("/admin");
  revalidatePath("/");
};

export const aceptarPendiente = async (datos: unknown) => {
  await exigirDueno();

  const resultado = idPendienteSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const alumno = await aceptarPendienteRepo(resultado.data.id);

  if (!alumno) {
    return {
      ok: false,
      errores: { id: ["El pendiente no existe o no tiene pago inicial"] },
    };
  }

  revalidarPendientes();

  return { ok: true, alumno };
};

export const rechazarPendiente = async (datos: unknown) => {
  await exigirDueno();

  const resultado = rechazarPendienteSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const alumno = await rechazarPendienteRepo(resultado.data);

  if (!alumno) {
    return { ok: false, errores: { id: ["El pendiente no existe"] } };
  }

  revalidarPendientes();

  return { ok: true, alumno };
};

export const firmarLecturaComprobante = async (datos: unknown) => {
  await exigirDueno();

  const resultado = comprobanteClaveSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  try {
    const url = await crearUrlLectura({
      clave: resultado.data.clave,
      bucket: "privado",
    });

    return { ok: true, url };
  } catch {
    return {
      ok: false,
      errores: { general: ["No se pudo leer el comprobante"] },
    };
  }
};
