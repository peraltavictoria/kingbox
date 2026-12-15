import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const RAIZ = join(process.cwd(), "src");
const SOSPECHOSO = /\p{L}\?(?!\p{L}+=)\p{L}|[\s>"'(]\?(?!\p{L}+=)\p{L}{2,}/u;

const listarCodigo = (carpeta: string): string[] =>
  readdirSync(carpeta, { withFileTypes: true }).flatMap((item) => {
    const ruta = join(carpeta, item.name);
    if (item.isDirectory()) {
      return listarCodigo(ruta);
    }
    return /\.tsx?$/.test(item.name) ? [ruta] : [];
  });

const buscarSospechosos = (): string[] =>
  listarCodigo(RAIZ).flatMap((ruta) =>
    readFileSync(ruta, "utf8")
      .split("\n")
      .flatMap((linea, indice) =>
        SOSPECHOSO.test(linea)
          ? [ruta + ":" + (indice + 1) + ": " + linea.trim()]
          : [],
      ),
  );

describe("textos", () => {
  it("no tiene acentos reemplazados por signos de pregunta", () => {
    expect(buscarSospechosos()).toEqual([]);
  });
});
