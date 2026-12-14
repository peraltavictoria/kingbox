import Image from "next/image";
import { Contenedor } from "@/components/publico/contenedor";
import { Revelar } from "@/components/publico/revelar";
import type { Entrenador } from "@/db/schema";
import { urlPublicaArchivo } from "@/lib/r2";

const iniciales = (nombre: string): string =>
  nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase() ?? "")
    .join("");

const TarjetaEntrenador = ({ entrenador }: { entrenador: Entrenador }) => {
  const foto = entrenador.fotoClave
    ? urlPublicaArchivo(entrenador.fotoClave)
    : null;

  return (
    <article className="group border border-border bg-card">
      <div className="relative aspect-[4/5] overflow-hidden bg-black text-white">
        {foto ? (
          <Image
            src={foto}
            alt={entrenador.nombre}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
          />
        ) : (
          <div className="flex h-full items-end bg-[linear-gradient(180deg,#1a1a1a_0%,#0a0a0a_100%)] p-6">
            <span className="font-heading text-8xl leading-none text-white/10">
              {iniciales(entrenador.nombre)}
            </span>
          </div>
        )}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent"
        />
      </div>
      <div className="border-t-2 border-primary px-5 py-5">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          {entrenador.especialidad}
        </p>
        <h3 className="mt-2 font-heading text-3xl uppercase leading-none tracking-wide">
          {entrenador.nombre}
        </h3>
      </div>
    </article>
  );
};

export const SeccionEntrenadores = ({
  entrenadores,
}: {
  entrenadores: Entrenador[];
}) => (
  <section
    id="entrenadores"
    className="scroll-mt-20 overflow-hidden bg-background py-24"
  >
    <Contenedor>
      <Revelar
        className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[1fr_auto] lg:items-end"
        direccion="izquierda"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary sm:text-sm">
            El equipo
          </p>
          <h2 className="mt-3 font-heading text-5xl uppercase leading-[0.9] sm:text-6xl">
            Entrenadores
          </h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
            Gente que sabe enseñar, corregir y exigirte en cada clase.
          </p>
        </div>
        <p className="font-heading text-sm uppercase tracking-[0.25em] text-muted-foreground">
          King Boxing
        </p>
      </Revelar>

      {entrenadores.length === 0 ? (
        <Revelar>
          <p className="mt-12 rounded-xl border border-dashed border-border px-6 py-12 text-center text-muted-foreground">
            Pronto vamos a presentar al equipo.
          </p>
        </Revelar>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {entrenadores.map((entrenador, indice) => (
            <Revelar
              key={entrenador.id}
              className="h-full"
              direccion="arriba"
              demora={indice * 90}
            >
              <TarjetaEntrenador entrenador={entrenador} />
            </Revelar>
          ))}
        </div>
      )}
    </Contenedor>
  </section>
);
