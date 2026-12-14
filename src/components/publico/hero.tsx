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
      className="dot-pattern pointer-events-none absolute inset-0 -z-20 opacity-15 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_85%)]"
    />
    <div
      aria-hidden
      className="pointer-events-none absolute -right-16 top-10 -z-10 hidden font-heading text-[18rem] leading-none text-white/[0.03] select-none lg:block"
    >
      KB
    </div>

    <Contenedor className="grid min-h-[calc(100svh-4rem)] gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-24">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary sm:text-sm">
          Club de kickboxing
        </p>
        <h1 className="mt-6 max-w-4xl font-heading text-7xl uppercase leading-[0.82] sm:text-8xl xl:text-[9rem]">
          Entren�
          <br />
          <span className="text-primary">fuerte.</span>
        </h1>
        <p className="mt-8 max-w-xl border-l-2 border-primary pl-5 text-base leading-7 text-white/65 sm:text-lg">
          Kickboxing, boxing fitness y defensa personal. T�cnica real,
          disciplina y un equipo que te exige y te acompa�a desde el primer d�a.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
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

      <div className="grid gap-px border border-white/10 bg-white/10 lg:self-center">
        {[
          { valor: "3", texto: "disciplinas" },
          { valor: "6", texto: "d�as de entrenamiento" },
          { valor: "1", texto: "equipo que te banca" },
        ].map((item) => (
          <div key={item.texto} className="bg-black px-6 py-6 sm:px-8">
            <p className="font-heading text-5xl leading-none text-primary sm:text-6xl">
              {item.valor}
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/55">
              {item.texto}
            </p>
          </div>
        ))}
      </div>
    </Contenedor>
  </section>
);
