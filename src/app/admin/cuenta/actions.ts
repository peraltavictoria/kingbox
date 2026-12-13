"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { exigirDueno } from "@/lib/sesion";
import { cambiarContrasenaSchema } from "@/lib/validaciones/cuenta";

const mensajePorCodigo: Record<string, string> = {
  INVALID_PASSWORD: "La contraseña actual es incorrecta",
  PASSWORD_TOO_SHORT: "La contraseña nueva es demasiado corta",
  PASSWORD_TOO_LONG: "La contraseña nueva es demasiado larga",
};

export const cambiarContrasena = async (datos: unknown) => {
  await exigirDueno();

  const resultado = cambiarContrasenaSchema.safeParse(datos);

  if (!resultado.success) {
    return { ok: false, errores: resultado.error.flatten().fieldErrors };
  }

  try {
    await auth.api.changePassword({
      body: {
        currentPassword: resultado.data.contrasenaActual,
        newPassword: resultado.data.contrasenaNueva,
      },
      headers: await headers(),
    });

    return { ok: true };
  } catch (error) {
    const codigo = (error as { body?: { code?: string } }).body?.code;
    const mensaje =
      (codigo && mensajePorCodigo[codigo]) ??
      "No se pudo cambiar la contraseña";

    if (codigo === "INVALID_PASSWORD") {
      return { ok: false, errores: { contrasenaActual: [mensaje] } };
    }

    if (codigo === "PASSWORD_TOO_SHORT" || codigo === "PASSWORD_TOO_LONG") {
      return { ok: false, errores: { contrasenaNueva: [mensaje] } };
    }

    return { ok: false, errores: { general: [mensaje] } };
  }
};
