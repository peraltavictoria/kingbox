import Link from "next/link";
import { cn } from "cn";
import { Contenedor } from "@/components/publico/contenedor";
import { buttonVariants } from "@/components/ui/button";

export default function Inicio() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-black text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/2 -z-10 size-[36rem] -translate-y-1/2 rounded-full bg-primary/25 blur-3xl"
      />
      <Contenedor className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary sm:text-sm">
          Kickboxing · Boxing fitness · Defensa personal
        </p>
        <h1 className="mt-4 max-w-3xl font-heading text-6xl uppercase leading-[0.88] sm:text-7xl lg:text-8xl">
          Entrená fuerte.
          <br />
          Entrená King Boxing.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
          Sumate a nuestras clases y entrená técnica, fuerza y disciplina con
          seguimiento de verdad.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/inscripcion"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 px-6 text-base font-semibold",
            )}
          >
            Inscribite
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
      </Contenedor>
    </section>
  );
}
