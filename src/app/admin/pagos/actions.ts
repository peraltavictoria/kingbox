"use server";

import { revalidatePath } from "next/cache";
import {
  confirmarPago as confirmarPagoRepo,
  insertarPago,
  rechazarPago as rechazarPagoRepo,
} from "@/lib/pagos";
import { crearUrlSubida, generarClave } from "@/lib/r2";
import { exigirDueno } from "@/lib/sesion";
import { comprobanteSchema } from "@/lib/validaciones/archivos";
import { idPagoSchema, registrarPagoSchema } from "@/lib/validaciones/pagos";

const revalidarPagos = () => {
  revalidatePath("/admin/pagos");
  revalidatePath("/admin/alumnos");
  revalidatePath("/admin");
  revalidatePath("/");
};

export const registrarPago = async (datos: unknown) => {
  await exigirDueno();

  const resultado = registrarPagoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  try {
    const pago = await insertarPago(resultado.data);
    revalidarPagos();
    return { ok: true, pago };
  } catch {
    return {
      ok: false,
      errores: { general: ["No se pudo registrar el pago"] },
    };
  }
};

export const confirmarPago = async (datos: unknown) => {
  await exigirDueno();

  const resultado = idPagoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const pago = await confirmarPagoRepo(resultado.data.id);

  if (!pago) {
    return {
      ok: false,
      errores: { id: ["El pago no existe o no está pendiente"] },
    };
  }

  revalidarPagos();

  return { ok: true, pago };
};

export const rechazarPago = async (datos: unknown) => {
  await exigirDueno();

  const resultado = idPagoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const pago = await rechazarPagoRepo(resultado.data.id);

  if (!pago) {
    return {
      ok: false,
      errores: { id: ["El pago no existe o no está pendiente"] },
    };
  }

  revalidarPagos();

  return { ok: true, pago };
};

export const firmarSubidaComprobantePago = async (datos: unknown) => {
  await exigirDueno();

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
