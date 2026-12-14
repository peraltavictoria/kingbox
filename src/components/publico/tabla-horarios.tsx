"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import type { ClaseConHorarios } from "@/lib/clases";
import { DIAS_CORTOS, formatearHora } from "@/lib/horarios";

type Entrada = {
  clave: string;
  claseId: string;
  nombre: string;
  nivel: string;
  dia: number;
  horaInicio: string;
  horaFin: string;
};

const armarEntradas = (clases: ClaseConHorarios[]): Entrada[] =>
  clases
    .flatMap((clase) =>
      clase.horarios.map((horario) => ({
        clave: horario.id,
        claseId: clase.id,
        nombre: clase.nombre,
        nivel: clase.nivel,
        dia: horario.dia,
        horaInicio: horario.horaInicio,
        horaFin: horario.horaFin,
      })),
    )
    .sort((a, b) => a.dia - b.dia || a.horaInicio.localeCompare(b.horaInicio));

export const TablaHorarios = ({ clases }: { clases: ClaseConHorarios[] }) => {
  const [filtro, setFiltro] = useState("todas");

  const entradas = armarEntradas(clases);
  const dias = [...new Set(entradas.map((entrada) => entrada.dia))].sort(
    (a, b) => a - b,
  );
  const visibles =
    filtro === "todas"
      ? entradas
      : entradas.filter((entrada) => entrada.claseId === filtro);

  const filtros = [
    { id: "todas", nombre: "Todas" },
    ...clases.map((clase) => ({ id: clase.id, nombre: clase.nombre })),
  ];

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar horarios por clase"
        className="flex flex-wrap gap-2"
      >
        {filtros.map((opcion) => (
          <button
            key={opcion.id}
            type="button"
            aria-pressed={filtro === opcion.id}
            onClick={() => setFiltro(opcion.id)}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "border-white/15 bg-transparent text-white/70 hover:bg-white/10 hover:text-white",
              filtro === opcion.id &&
                "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground",
            )}
          >
            {opcion.nombre}
          </button>
        ))}
      </div>

      {dias.length === 0 ? (
        <p className="mt-10 rounded-xl border border-dashed border-white/15 px-6 py-12 text-center text-white/60">
          Todavía no hay horarios publicados.
        </p>
      ) : (
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {dias.map((dia) => {
            const delDia = visibles
              .filter((entrada) => entrada.dia === dia)
              .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));

            return (
              <div
                key={dia}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
              >
                <p className="text-center font-heading text-xl uppercase tracking-[0.2em] text-white/60">
                  {DIAS_CORTOS[dia]}
                </p>
                {delDia.length === 0 ? (
                  <p className="py-6 text-center text-xs uppercase tracking-widest text-white/25">
                    Libre
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {delDia.map((entrada) => (
                      <li
                        key={entrada.clave}
                        className="rounded-lg border border-white/10 bg-black/30 p-3"
                      >
                        <p className="font-heading text-base leading-none tracking-wide">
                          {formatearHora(entrada.horaInicio)}{" "}
                          <span className="text-white/40">
                            a {formatearHora(entrada.horaFin)}
                          </span>
                        </p>
                        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary">
                          {entrada.nombre}
                        </p>
                        <p className="mt-0.5 text-[11px] text-white/45">
                          {entrada.nivel}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
