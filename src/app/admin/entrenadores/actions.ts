"use server";

import { revalidatePath, updateTag } from "next/cache";
import {
  desactivarEntrenador,
  insertarEntrenador,
  modificarEntrenador,
} from "@/lib/entrenadores";
import { crearUrlSubida, generarClave } from "@/lib/r2";
import { exigirDueno } from "@/lib/sesion";
import { fotoSchema } from "@/lib/validaciones/archivos";
import {
  actualizarEntrenadorSchema,
  entrenadorSchema,
  idEntrenadorSchema,
} from "@/lib/validaciones/entrenadores";

export const crearEntrenador = async (datos: unknown) => {
  await exigirDueno();

  const resultado = entrenadorSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const entrenador = await insertarEntrenador(resultado.data);

  revalidatePath("/admin/entrenadores");
  revalidatePath("/");
  updateTag("entrenadores");

  return { ok: true, entrenador };
};

export const actualizarEntrenador = async (datos: unknown) => {
  await exigirDueno();

  const resultado = actualizarEntrenadorSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const entrenador = await modificarEntrenador(resultado.data);

  if (!entrenador) {
    return { ok: false, errores: { id: ["El entrenador no existe"] } };
  }

  revalidatePath("/admin/entrenadores");
  revalidatePath("/");
  updateTag("entrenadores");

  return { ok: true, entrenador };
};

export const darDeBajaEntrenador = async (datos: unknown) => {
  await exigirDueno();

  const resultado = idEntrenadorSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const entrenador = await desactivarEntrenador(resultado.data.id);

  if (!entrenador) {
    return { ok: false, errores: { id: ["El entrenador no existe"] } };
  }

  revalidatePath("/admin/entrenadores");
  revalidatePath("/");
  updateTag("entrenadores");

  return { ok: true, entrenador };
};

export const firmarSubidaFoto = async (datos: unknown) => {
  await exigirDueno();

  const resultado = fotoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  try {
    const clave = generarClave({
      carpeta: "entrenadores",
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
