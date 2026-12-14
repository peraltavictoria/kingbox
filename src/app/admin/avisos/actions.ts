"use server";

import { revalidatePath, updateTag } from "next/cache";
import { eliminarAviso, insertarAviso, modificarAviso } from "@/lib/avisos";
import { crearUrlSubida, generarClave } from "@/lib/r2";
import { exigirDueno } from "@/lib/sesion";
import { fotoSchema } from "@/lib/validaciones/archivos";
import {
  actualizarAvisoSchema,
  avisoSchema,
  idAvisoSchema,
} from "@/lib/validaciones/avisos";

export const crearAviso = async (datos: unknown) => {
  await exigirDueno();

  const resultado = avisoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const aviso = await insertarAviso(resultado.data);

  revalidatePath("/admin/avisos");
  revalidatePath("/");
  updateTag("avisos");

  return { ok: true, aviso };
};

export const actualizarAviso = async (datos: unknown) => {
  await exigirDueno();

  const resultado = actualizarAvisoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const aviso = await modificarAviso(resultado.data);

  if (!aviso) {
    return { ok: false, errores: { id: ["El aviso no existe"] } };
  }

  revalidatePath("/admin/avisos");
  revalidatePath("/");
  updateTag("avisos");

  return { ok: true, aviso };
};

export const borrarAviso = async (datos: unknown) => {
  await exigirDueno();

  const resultado = idAvisoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const aviso = await eliminarAviso(resultado.data.id);

  if (!aviso) {
    return { ok: false, errores: { id: ["El aviso no existe"] } };
  }

  revalidatePath("/admin/avisos");
  revalidatePath("/");
  updateTag("avisos");

  return { ok: true, aviso };
};

export const firmarSubidaImagenAviso = async (datos: unknown) => {
  await exigirDueno();

  const resultado = fotoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  try {
    const clave = generarClave({
      carpeta: "avisos",
      tipo: resultado.data.tipo,
    });
    const url = await crearUrlSubida({
      clave,
      tipo: resultado.data.tipo,
      bucket: "publico",
    });

    return { ok: true, url, clave };
  } catch {
    return {
      ok: false,
      errores: { general: ["No se pudo preparar la subida"] },
    };
  }
};
