import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";
import { Contenedor } from "@/components/publico/contenedor";
import { buttonVariants } from "@/components/ui/button";

const ETIQUETAS = [
  { texto: "Kickboxing", posicion: "left-0 top-6 sm:left-2" },
  {
    texto: "Boxing fitness",
    posicion: "right-0 top-16 sm:right-2",
  },
  {
    texto: "Defensa personal",
    posicion: "bottom-10 left-4 sm:left-8",
  },
] as const;

export default function Inicio() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-black text-white"
    >
      <div
        aria-hidden
        className="fondo-puntos pointer-events-none absolute inset-0 -z-20 text-white/10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 -z-10 size-[34rem] rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 right-0 -z-10 size-[30rem] rounded-full bg-primary/10 blur-3xl"
      />

      <Contenedor className="grid gap-16 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary sm:text-sm">
            Kickboxing · Boxing fitness · Defensa personal
          </p>
          <h1 className="mt-5 max-w-3xl font-heading text-6xl uppercase leading-[0.85] sm:text-7xl xl:text-8xl">
            Entrená fuerte.
            <br />
            <span className="text-primary">Viví King Boxing.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
            Técnica, fuerza y disciplina en cada clase. Un club para arrancar
            desde cero, mejorar tu nivel o prepararte para competir.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/inscripcion"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 gap-2 px-6 text-base font-semibold",
              )}
            >
              Inscribite
              <ArrowRight />
            </Link>
            <Link
              href="/#clases"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-white/25 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white",
              )}
            >
              Ver clases
            </Link>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md items-center justify-center pb-6 pt-10 lg:pb-0 lg:pt-0">
          {ETIQUETAS.map((etiqueta, indice) => (
            <span
              key={etiqueta.texto}
              aria-hidden
              className={cn(
                "absolute z-10 hidden items-center gap-2 rounded-full border border-white/15 bg-black/70 px-4 py-2 text-xs font-medium uppercase tracking-widest text-white/80 backdrop-blur sm:inline-flex",
                indice % 2 === 0 ? "animate-float" : "animate-float-offset",
                etiqueta.posicion,
              )}
            >
              <span className="size-1.5 rounded-full bg-primary" />
              {etiqueta.texto}
            </span>
          ))}

          <div className="relative flex size-64 items-center justify-center sm:size-80">
            <div
              aria-hidden
              className="absolute inset-0 animate-float-offset rounded-full border border-primary/35"
            />
            <div
              aria-hidden
              className="absolute inset-6 animate-float rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-sm"
            />
            <div
              aria-hidden
              className="absolute inset-16 rounded-full bg-primary/20 blur-2xl"
            />
            <div className="relative flex animate-float flex-col items-center gap-1">
              <span className="font-heading text-8xl font-bold leading-[0.8] text-primary">
                KB
              </span>
              <span className="font-heading text-sm uppercase tracking-[0.45em] text-white/75">
                King Boxing
              </span>
            </div>
          </div>
        </div>
      </Contenedor>
    </section>
  );
}
