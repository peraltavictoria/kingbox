import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ExternalLink } from "lucide-react";
import { Contenedor } from "@/components/publico/contenedor";
import { Revelar } from "@/components/publico/revelar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Aviso } from "@/db/schema";
import { ETIQUETAS_TIPO_AVISO } from "@/lib/avisos-constantes";
import { urlPublicaArchivo } from "@/lib/r2";

const formatearFecha = (fecha: string): string =>
  new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${fecha}T00:00:00Z`));

const TarjetaAviso = ({ aviso }: { aviso: Aviso }) => {
  const imagen = aviso.imagenClave
    ? urlPublicaArchivo(aviso.imagenClave)
    : null;

  return (
    <Card className="group gap-0 overflow-hidden pt-0">
      {imagen ? (
        <div className="relative aspect-[16/9] overflow-hidden bg-black">
          <Image
            src={imagen}
            alt={aviso.titulo}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div
          className="dot-pattern h-28 border-b border-border bg-muted/40"
          aria-hidden
        />
      )}

      <CardHeader className="gap-3 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{ETIQUETAS_TIPO_AVISO[aviso.tipo]}</Badge>
          {aviso.fecha ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5" />
              {formatearFecha(aviso.fecha)}
            </span>
          ) : null}
        </div>
        <CardTitle className="font-heading text-2xl uppercase tracking-wide">
          {aviso.titulo}
        </CardTitle>
        <CardDescription className="whitespace-pre-line text-sm leading-6">
          {aviso.texto}
        </CardDescription>
      </CardHeader>

      {aviso.link ? (
        <CardContent className="mt-auto">
          <Link
            href={aviso.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Ver m?s
            <ExternalLink className="size-3.5" />
          </Link>
        </CardContent>
      ) : null}
    </Card>
  );
};

export const SeccionAvisos = ({ avisos }: { avisos: Aviso[] }) => (
  <section
    id="avisos"
    className="scroll-mt-20 overflow-hidden border-y border-border bg-muted/30 py-24"
  >
    <Contenedor>
      <Revelar className="max-w-2xl" direccion="izquierda">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary sm:text-sm">
          Novedades
        </p>
        <h2 className="mt-3 font-heading text-5xl uppercase leading-[0.9] sm:text-6xl">
          Avisos
        </h2>
        <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
          Clases especiales, torneos y novedades del club.
        </p>
      </Revelar>

      {avisos.length === 0 ? (
        <Revelar>
          <p className="mt-12 rounded-xl border border-dashed border-border px-6 py-12 text-center text-muted-foreground">
            No hay avisos por ahora.
          </p>
        </Revelar>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {avisos.map((aviso, indice) => (
            <Revelar
              key={aviso.id}
              className="h-full"
              direccion="derecha"
              demora={indice * 90}
            >
              <TarjetaAviso aviso={aviso} />
            </Revelar>
          ))}
        </div>
      )}
    </Contenedor>
  </section>
);
