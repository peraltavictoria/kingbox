export const ZONA_HORARIA = "America/Argentina/Tucuman";

export type EstadoPago = "pagado" | "impago";

export const fechaEnArgentina = (fecha: Date): string =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_HORARIA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(fecha);

export const fechaHoyArgentina = (): string => fechaEnArgentina(new Date());

export const sumarMes = (fecha: string): string => {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const mesDestino = (mes % 12) + 1;
  const anioDestino = mes === 12 ? anio + 1 : anio;
  const ultimoDia = new Date(Date.UTC(anioDestino, mesDestino, 0)).getUTCDate();
  const diaDestino = Math.min(dia, ultimoDia);

  return [
    anioDestino,
    String(mesDestino).padStart(2, "0"),
    String(diaDestino).padStart(2, "0"),
  ].join("-");
};

export const calcularVencimiento = (
  ultimaCuota: string | null,
): string | null => (ultimaCuota ? sumarMes(ultimaCuota) : null);

export const calcularEstadoPago = (opciones: {
  vencimiento: string | null;
  hoy: string;
}): EstadoPago | null => {
  if (!opciones.vencimiento) {
    return null;
  }

  return opciones.hoy <= opciones.vencimiento ? "pagado" : "impago";
};

export const ultimosMeses = (opciones: {
  cantidad: number;
  hoy: string;
}): string[] => {
  const [anio, mes] = opciones.hoy.split("-").map(Number);
  const meses = [];

  for (let indice = opciones.cantidad - 1; indice >= 0; indice--) {
    const numero = anio * 12 + (mes - 1) - indice;
    const anioMes = Math.floor(numero / 12);
    const mesMes = (numero % 12) + 1;
    meses.push(`${anioMes}-${String(mesMes).padStart(2, "0")}`);
  }

  return meses;
};
