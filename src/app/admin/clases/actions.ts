"use server";

import { revalidatePath, updateTag } from "next/cache";
import { desactivarClase, insertarClase, modificarClase } from "@/lib/clases";
import { exigirDueno } from "@/lib/sesion";
import {
  actualizarClaseSchema,
  claseSchema,
  idClaseSchema,
} from "@/lib/validaciones/clases";

export const crearClase = async (datos: unknown) => {
  await exigirDueno();

  const resultado = claseSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const clase = await insertarClase(resultado.data);

  revalidatePath("/admin/clases");
  revalidatePath("/");
  updateTag("clases");

  return { ok: true, clase };
};

export const actualizarClase = async (datos: unknown) => {
  await exigirDueno();

  const resultado = actualizarClaseSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const clase = await modificarClase(resultado.data);

  if (!clase) {
    return { ok: false, errores: { id: ["La clase no existe"] } };
  }

  revalidatePath("/admin/clases");
  revalidatePath("/");
  updateTag("clases");

  return { ok: true, clase };
};

export const darDeBajaClase = async (datos: unknown) => {
  await exigirDueno();

  const resultado = idClaseSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const clase = await desactivarClase(resultado.data.id);

  if (!clase) {
    return { ok: false, errores: { id: ["La clase no existe"] } };
  }

  revalidatePath("/admin/clases");
  revalidatePath("/");
  updateTag("clases");

  return { ok: true, clase };
};
