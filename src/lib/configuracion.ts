import { eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { db } from "@/db";
import { config as tablaConfig, type Config } from "@/db/schema";
import type { DatosConfiguracion } from "./validaciones/configuracion";

const ID_CONFIG = 1;

export const obtenerConfiguracion = async (): Promise<Config> => {
  const filas = await db
    .select()
    .from(tablaConfig)
    .where(eq(tablaConfig.id, ID_CONFIG))
    .limit(1);

  if (filas.length > 0) {
    return filas[0];
  }

  const creadas = await db
    .insert(tablaConfig)
    .values({ id: ID_CONFIG })
    .returning();

  return creadas[0];
};

export const actualizarConfiguracion = async (
  datos: DatosConfiguracion,
): Promise<Config> => {
  const filas = await db
    .insert(tablaConfig)
    .values({ id: ID_CONFIG, ...datos })
    .onConflictDoUpdate({ target: tablaConfig.id, set: datos })
    .returning();

  return filas[0];
};

export type ConfiguracionPublica = {
  cuotaMensual: number;
  montoInscripcion: number;
  aliasTransferencia: string;
  titular: string;
};

export const obtenerConfiguracionPublica =
  async (): Promise<ConfiguracionPublica> => {
    "use cache";
    cacheTag("configuracion");

    const { cuotaMensual, montoInscripcion, aliasTransferencia, titular } =
      await obtenerConfiguracion();

    return { cuotaMensual, montoInscripcion, aliasTransferencia, titular };
  };
