import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { Contenedor } from "@/components/publico/contenedor";
import { Revelar } from "@/components/publico/revelar";
import { TablaHorarios } from "@/components/publico/tabla-horarios";
import { buttonVariants } from "@/components/ui/button";
import type { ClaseConHorarios } from "@/lib/clases";

export const SeccionHorarios = ({ clases }: { clases: ClaseConHorarios[] }) => (
  <section id="horarios" className="scroll-mt-20 bg-black py-24 text-white">
    <Contenedor>
      <Revelar
        className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        direccion="izquierda"
      >
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary sm:text-sm">
            <CalendarDays className="size-4" />
            Semana de entrenamiento
          </p>
          <h2 className="mt-3 font-heading text-5xl uppercase leading-[0.9] sm:text-6xl">
            Horarios
          </h2>
          <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg">
            Filtrá por clase y encontrá tu horario. Las puertas abren unos
            minutos antes de cada turno.
          </p>
        </div>
        <Link
          href="/inscripcion"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 shrink-0 gap-2 px-6 text-base font-semibold",
          )}
        >
          Reservar mi lugar
          <ArrowRight />
        </Link>
      </Revelar>

      <Revelar className="mt-10" direccion="arriba" demora={100}>
        <TablaHorarios clases={clases} />
      </Revelar>
    </Contenedor>
  </section>
);
