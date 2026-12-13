"use server";

import { revalidatePath } from "next/cache";
import { darDeBaja as darDeBajaRepo } from "@/lib/alumnos";
import { exigirDueno } from "@/lib/sesion";
import { idAlumnoSchema } from "@/lib/validaciones/bajas";

export const darDeBaja = async (datos: unknown) => {
  await exigirDueno();

  const resultado = idAlumnoSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  const alumno = await darDeBajaRepo(resultado.data.id);

  if (!alumno) {
    return {
      ok: false,
      errores: { id: ["El alumno no existe o no está activo"] },
    };
  }

  revalidatePath("/admin/alumnos");
  revalidatePath("/admin");
  revalidatePath("/");

  return { ok: true, alumno };
};
