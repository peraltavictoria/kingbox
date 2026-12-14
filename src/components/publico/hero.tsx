import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";
import { Contenedor } from "@/components/publico/contenedor";
import { buttonVariants } from "@/components/ui/button";

export const Hero = () => (
  <section
    id="inicio"
    className="relative isolate overflow-hidden border-b border-white/10 bg-black text-white"
  >
    <div
      aria-hidden
      className="dot-pattern pointer-events-none absolute inset-0 -z-20 opacity-[0.18]"
    />
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[38%] border-l border-white/10 lg:block"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,transparent_48%,rgba(220,38,38,0.18)_48%,rgba(220,38,38,0.18)_50%,transparent_50%,transparent_100%)]" />
      <div className="absolute bottom-10 left-8">
        <p className="font-heading text-[11rem] leading-[0.8] text-white/[0.06]">
          KB
        </p>
      </div>
    </div>

    <Contenedor className="grid min-h-[calc(100svh-4rem)] gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-20">
      <div className="max-w-4xl">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-primary" />
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60 sm:text-sm">
            Club de kickboxing
          </p>
        </div>

        <h1 className="mt-8 font-heading text-[4.5rem] uppercase leading-[0.82] sm:text-8xl xl:text-[9.5rem]">
          <span className="block">Entren�</span>
          <span className="block text-primary">con todo.</span>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <p className="max-w-lg text-base leading-7 text-white/65 sm:text-lg">
            Kickboxing, boxing fitness y defensa personal. T�cnica real,
            constancia y un lugar donde se entrena en serio.
          </p>
          <div className="flex flex-wrap gap-3">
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
      </div>

      <div className="border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <p className="font-heading text-sm uppercase tracking-[0.3em] text-primary">
          King Boxing
        </p>
        <div className="mt-8 grid gap-6">
          {[
            {
              nombre: "Kickboxing",
              detalle: "T�cnica, contacto y progreso real",
            },
            {
              nombre: "Boxing fitness",
              detalle: "Potencia, cardio y coordinaci�n",
            },
            {
              nombre: "Defensa personal",
              detalle: "Recursos �tiles para el d�a a d�a",
            },
          ].map((item, indice) => (
            <div
              key={item.nombre}
              className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
            >
              <span className="font-heading text-lg text-primary">
                0{indice + 1}
              </span>
              <p className="font-heading text-2xl uppercase leading-none tracking-wide">
                {item.nombre}
              </p>
              <p className="col-start-2 text-sm text-white/55">
                {item.detalle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Contenedor>
  </section>
);
