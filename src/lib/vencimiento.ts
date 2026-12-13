export const ZONA_HORARIA = "America/Argentina/Tucuman";

export const fechaEnArgentina = (fecha: Date): string =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_HORARIA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(fecha);

export const fechaHoyArgentina = (): string => fechaEnArgentina(new Date());
