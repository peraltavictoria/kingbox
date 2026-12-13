import { describe, expect, it } from "vitest";
import { TAMANIO_MAX_COMPROBANTE, TAMANIO_MAX_FOTO } from "./archivos";
import { filtrosAlumnosSchema } from "./validaciones/alumnos";
import { comprobanteSchema, fotoSchema } from "./validaciones/archivos";
import { claseSchema } from "./validaciones/clases";
import { configuracionSchema } from "./validaciones/configuracion";
import { cambiarContrasenaSchema } from "./validaciones/cuenta";
import { inscripcionSchema } from "./validaciones/inscripcion";
import { registrarPagoSchema } from "./validaciones/pagos";
import { comprobanteClaveSchema } from "./validaciones/pendientes";

const CLASE_ID = "11111111-1111-4111-8111-111111111111";
const OTRA_CLASE_ID = "22222222-2222-4222-8222-222222222222";

const inscripcionBase = {
  nombre: "Ana",
  apellido: "Pérez",
  email: "ana@example.com",
  telefono: "3815551234",
  clases: [CLASE_ID],
  metodoPago: "efectivo" as const,
  comprobanteClave: null,
};

describe("inscripcionSchema", () => {
  it("acepta efectivo sin comprobante", () => {
    expect(inscripcionSchema.safeParse(inscripcionBase).success).toBe(true);
  });

  it("exige comprobante para transferencia", () => {
    const resultado = inscripcionSchema.safeParse({
      ...inscripcionBase,
      metodoPago: "transferencia",
    });
    expect(resultado.success).toBe(false);
  });

  it("rechaza comprobantes fuera de la carpeta", () => {
    const resultado = inscripcionSchema.safeParse({
      ...inscripcionBase,
      metodoPago: "transferencia",
      comprobanteClave: "fotos/comprobante.pdf",
    });
    expect(resultado.success).toBe(false);
  });

  it("acepta transferencia con clave válida", () => {
    const resultado = inscripcionSchema.safeParse({
      ...inscripcionBase,
      metodoPago: "transferencia",
      comprobanteClave: "comprobantes/abc.pdf",
    });
    expect(resultado.success).toBe(true);
  });

  it("rechaza clases repetidas", () => {
    const resultado = inscripcionSchema.safeParse({
      ...inscripcionBase,
      clases: [CLASE_ID, CLASE_ID],
    });
    expect(resultado.success).toBe(false);
  });

  it("valida email, teléfono y clases", () => {
    expect(
      inscripcionSchema.safeParse({ ...inscripcionBase, email: "mal" }).success,
    ).toBe(false);
    expect(
      inscripcionSchema.safeParse({ ...inscripcionBase, telefono: "abc" })
        .success,
    ).toBe(false);
    expect(
      inscripcionSchema.safeParse({ ...inscripcionBase, clases: [] }).success,
    ).toBe(false);
    expect(
      inscripcionSchema.safeParse({
        ...inscripcionBase,
        clases: [CLASE_ID, OTRA_CLASE_ID],
      }).success,
    ).toBe(true);
  });
});

describe("registrarPagoSchema", () => {
  const pagoBase = {
    alumnoId: CLASE_ID,
    tipo: "cuota" as const,
    metodo: "efectivo" as const,
    monto: 25000,
    fechaPago: "2026-12-01",
  };

  it("acepta un pago válido", () => {
    expect(registrarPagoSchema.safeParse(pagoBase).success).toBe(true);
  });

  it("rechaza monto inválido y fecha inválida", () => {
    expect(
      registrarPagoSchema.safeParse({ ...pagoBase, monto: 0 }).success,
    ).toBe(false);
    expect(
      registrarPagoSchema.safeParse({ ...pagoBase, monto: 1.5 }).success,
    ).toBe(false);
    expect(
      registrarPagoSchema.safeParse({
        ...pagoBase,
        fechaPago: "2026-13-01",
      }).success,
    ).toBe(false);
  });

  it("rechaza comprobante con prefijo incorrecto", () => {
    expect(
      registrarPagoSchema.safeParse({
        ...pagoBase,
        metodo: "transferencia",
        comprobanteClave: "otros/a.pdf",
      }).success,
    ).toBe(false);
  });
});

describe("filtrosAlumnosSchema", () => {
  it("aplica valores por defecto", () => {
    expect(filtrosAlumnosSchema.parse({})).toEqual({
      busqueda: "",
      estado: "todos",
      pagina: 1,
      porPagina: 10,
    });
  });

  it("convierte página y tamaño", () => {
    const filtros = filtrosAlumnosSchema.parse({
      pagina: "2",
      porPagina: "20",
    });
    expect(filtros.pagina).toBe(2);
    expect(filtros.porPagina).toBe(20);
  });

  it("ignora clase vacía y rechaza uuid inválido", () => {
    expect(filtrosAlumnosSchema.parse({ claseId: "" }).claseId).toBeUndefined();
    expect(filtrosAlumnosSchema.safeParse({ claseId: "nope" }).success).toBe(
      false,
    );
  });

  it("rechaza estados y tamaños fuera de rango", () => {
    expect(filtrosAlumnosSchema.safeParse({ estado: "viejo" }).success).toBe(
      false,
    );
    expect(filtrosAlumnosSchema.safeParse({ porPagina: "100" }).success).toBe(
      false,
    );
  });
});

describe("archivos", () => {
  it("limita fotos a 5 MB y tipos de imagen", () => {
    expect(
      fotoSchema.safeParse({ tipo: "image/png", tamanio: TAMANIO_MAX_FOTO })
        .success,
    ).toBe(true);
    expect(
      fotoSchema.safeParse({
        tipo: "application/pdf",
        tamanio: 1000,
      }).success,
    ).toBe(false);
    expect(
      fotoSchema.safeParse({
        tipo: "image/png",
        tamanio: TAMANIO_MAX_FOTO + 1,
      }).success,
    ).toBe(false);
  });

  it("permite PDF en comprobantes hasta 10 MB", () => {
    expect(
      comprobanteSchema.safeParse({
        tipo: "application/pdf",
        tamanio: TAMANIO_MAX_COMPROBANTE,
      }).success,
    ).toBe(true);
    expect(
      comprobanteSchema.safeParse({
        tipo: "application/pdf",
        tamanio: TAMANIO_MAX_COMPROBANTE + 1,
      }).success,
    ).toBe(false);
  });
});

describe("claseSchema", () => {
  const claseBase = {
    nombre: "Kickboxing",
    descripcion: "Clase de prueba",
    nivel: "Inicial",
    orden: 1,
    horarios: [{ dia: 1, horaInicio: "19:00", horaFin: "20:00" }],
  };

  it("acepta una clase válida", () => {
    expect(claseSchema.safeParse(claseBase).success).toBe(true);
  });

  it("rechaza horarios invertidos y días inválidos", () => {
    expect(
      claseSchema.safeParse({
        ...claseBase,
        horarios: [{ dia: 1, horaInicio: "20:00", horaFin: "19:00" }],
      }).success,
    ).toBe(false);
    expect(
      claseSchema.safeParse({
        ...claseBase,
        horarios: [{ dia: 9, horaInicio: "10:00", horaFin: "11:00" }],
      }).success,
    ).toBe(false);
  });

  it("exige al menos un horario", () => {
    expect(claseSchema.safeParse({ ...claseBase, horarios: [] }).success).toBe(
      false,
    );
  });
});

describe("configuracionSchema", () => {
  it("rechaza montos negativos y campos vacíos", () => {
    expect(
      configuracionSchema.safeParse({
        cuotaMensual: -1,
        montoInscripcion: 0,
        aliasTransferencia: "alias",
        titular: "Titular",
      }).success,
    ).toBe(false);
    expect(
      configuracionSchema.safeParse({
        cuotaMensual: 1000,
        montoInscripcion: 0,
        aliasTransferencia: "",
        titular: "Titular",
      }).success,
    ).toBe(false);
  });
});

describe("cambiarContrasenaSchema", () => {
  it("exige la actual y una nueva de al menos 8", () => {
    expect(
      cambiarContrasenaSchema.safeParse({
        contrasenaActual: "actual",
        contrasenaNueva: "corta",
      }).success,
    ).toBe(false);
    expect(
      cambiarContrasenaSchema.safeParse({
        contrasenaActual: "actual",
        contrasenaNueva: "nueva-clave",
      }).success,
    ).toBe(true);
  });
});

describe("comprobanteClaveSchema", () => {
  it("solo acepta claves de comprobantes", () => {
    expect(
      comprobanteClaveSchema.safeParse({ clave: "comprobantes/a.pdf" }).success,
    ).toBe(true);
    expect(
      comprobanteClaveSchema.safeParse({ clave: "comprobantes/" }).success,
    ).toBe(false);
    expect(
      comprobanteClaveSchema.safeParse({ clave: "fotos/a.pdf" }).success,
    ).toBe(false);
  });
});
