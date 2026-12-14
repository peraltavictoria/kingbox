import { Contenedor } from "@/components/publico/contenedor";
import { Hero } from "@/components/publico/hero";
import { SeccionAvisos } from "@/components/publico/seccion-avisos";
import { SeccionCuota } from "@/components/publico/seccion-cuota";
import { SeccionEntrenadores } from "@/components/publico/seccion-entrenadores";
import { SeccionHorarios } from "@/components/publico/seccion-horarios";
import { TarjetaClase } from "@/components/publico/tarjeta-clase";
import { Revelar } from "@/components/publico/revelar";
import { listarAvisosPublicos } from "@/lib/avisos";
import { listarClasesPublicas } from "@/lib/clases";
import { obtenerConfiguracionPublica } from "@/lib/configuracion";
import { listarEntrenadoresPublicos } from "@/lib/entrenadores";

export default async function Inicio() {
  const [clases, configuracion, avisos, entrenadores] = await Promise.all([
    listarClasesPublicas(),
    obtenerConfiguracionPublica(),
    listarAvisosPublicos(),
    listarEntrenadoresPublicos(),
  ]);

  return (
    <>
      <Hero />

      <section
        id="clases"
        className="scroll-mt-20 overflow-hidden bg-background py-24"
      >
        <Contenedor>
          <Revelar className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary sm:text-sm">
              Entrenamiento
            </p>
            <h2 className="mt-3 font-heading text-5xl uppercase leading-[0.9] sm:text-6xl">
              Nuestras clases
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
              Elegí la disciplina que más va con vos. Todas las clases se
              adaptan a distintos niveles y las dictan entrenadores del club.
            </p>
          </Revelar>

          {clases.length === 0 ? (
            <Revelar>
              <p className="mt-12 rounded-xl border border-dashed border-border px-6 py-12 text-center text-muted-foreground">
                Estamos armando la grilla de clases. Volvé a visitarnos pronto.
              </p>
            </Revelar>
          ) : (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {clases.map((clase, indice) => (
                <Revelar
                  key={clase.id}
                  className="h-full"
                  direccion={indice % 2 === 0 ? "izquierda" : "derecha"}
                  demora={indice * 90}
                >
                  <TarjetaClase clase={clase} />
                </Revelar>
              ))}
            </div>
          )}
        </Contenedor>
      </section>

      <SeccionHorarios clases={clases} />

      <SeccionCuota configuracion={configuracion} />

      <SeccionEntrenadores entrenadores={entrenadores} />

      <SeccionAvisos avisos={avisos} />
    </>
  );
}
