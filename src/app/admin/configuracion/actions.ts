"use server";

import { revalidatePath, updateTag } from "next/cache";
import { actualizarConfiguracion } from "@/lib/configuracion";
import { exigirDueno } from "@/lib/sesion";
import {
  configuracionSchema,
  type DatosConfiguracion,
} from "@/lib/validaciones/configuracion";

export const guardarConfiguracion = async (datos: DatosConfiguracion) => {
  await exigirDueno();

  const resultado = configuracionSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const configuracion = await actualizarConfiguracion(resultado.data);

  revalidatePath("/admin/configuracion");
  revalidatePath("/");
  updateTag("configuracion");

  return { ok: true, configuracion };
};
