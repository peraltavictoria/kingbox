import { describe, expect, it } from "vitest";
import {
  calcularEstadoPago,
  calcularVencimiento,
  fechaEnArgentina,
  sumarMes,
  ultimosMeses,
} from "./vencimiento";

describe("sumarMes", () => {
  it("suma un mes calendario", () => {
    expect(sumarMes("2026-03-05")).toBe("2026-04-05");
  });

  it("ajusta al último día de febrero", () => {
    expect(sumarMes("2026-01-31")).toBe("2026-02-28");
  });

  it("respeta el año bisiesto", () => {
    expect(sumarMes("2024-01-31")).toBe("2024-02-29");
  });

  it("cruza el fin de año", () => {
    expect(sumarMes("2026-12-30")).toBe("2027-01-30");
    expect(sumarMes("2026-12-31")).toBe("2027-01-31");
  });

  it("ajusta meses de 30 días", () => {
    expect(sumarMes("2026-08-31")).toBe("2026-09-30");
  });
});

describe("calcularVencimiento", () => {
  it("vence un mes después del último pago", () => {
    expect(calcularVencimiento("2026-06-15")).toBe("2026-07-15");
  });

  it("no vence sin cuotas", () => {
    expect(calcularVencimiento(null)).toBeNull();
  });

  it("un pago adelantado corre desde la fecha de pago", () => {
    expect(calcularVencimiento("2026-12-01")).toBe("2027-01-01");
  });
});

describe("calcularEstadoPago", () => {
  it("el día del vencimiento cuenta como pagado", () => {
    expect(
      calcularEstadoPago({ vencimiento: "2026-12-12", hoy: "2026-12-12" }),
    ).toBe("pagado");
  });

  it("el día siguiente es impago", () => {
    expect(
      calcularEstadoPago({ vencimiento: "2026-12-12", hoy: "2026-12-13" }),
    ).toBe("impago");
  });

  it("sin vencimiento no hay estado", () => {
    expect(
      calcularEstadoPago({ vencimiento: null, hoy: "2026-12-13" }),
    ).toBeNull();
  });
});

describe("ultimosMeses", () => {
  it("devuelve los últimos meses en orden", () => {
    expect(ultimosMeses({ cantidad: 6, hoy: "2026-12-12" })).toEqual([
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12",
    ]);
  });

  it("cruza el año", () => {
    expect(ultimosMeses({ cantidad: 6, hoy: "2026-02-15" })).toEqual([
      "2025-09",
      "2025-10",
      "2025-11",
      "2025-12",
      "2026-01",
      "2026-02",
    ]);
  });

  it("soporta un solo mes", () => {
    expect(ultimosMeses({ cantidad: 1, hoy: "2026-02-15" })).toEqual([
      "2026-02",
    ]);
  });
});

describe("fechaEnArgentina", () => {
  it("usa la zona horaria de Tucumán", () => {
    expect(fechaEnArgentina(new Date("2026-03-01T02:30:00Z"))).toBe(
      "2026-02-28",
    );
    expect(fechaEnArgentina(new Date("2026-03-01T03:30:00Z"))).toBe(
      "2026-03-01",
    );
  });
});
