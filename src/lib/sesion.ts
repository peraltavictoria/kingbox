import { headers } from "next/headers";
import { auth } from "./auth";

export const obtenerSesion = async () => {
  const cabeceras = await headers();
  return auth.api.getSession({ headers: cabeceras });
};

export const exigirDueno = async () => {
  const sesion = await obtenerSesion();
  if (!sesion) {
    throw new Error("No autorizado");
  }
  return sesion;
};
