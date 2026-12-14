export const TIPOS_AVISO = ["clase", "torneo", "evento", "aviso"] as const;

export const ETIQUETAS_TIPO_AVISO: Record<
  (typeof TIPOS_AVISO)[number],
  string
> = {
  clase: "Clase",
  torneo: "Torneo",
  evento: "Evento",
  aviso: "Aviso",
};
