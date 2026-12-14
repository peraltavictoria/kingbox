import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ClaseConHorarios } from "@/lib/clases";
import { DIAS_CORTOS, formatearHora } from "@/lib/horarios";
import { urlPublicaArchivo } from "@/lib/r2";

export const TarjetaClase = ({ clase }: { clase: ClaseConHorarios }) => {
  const imagen = clase.imagenClave
    ? urlPublicaArchivo(clase.imagenClave)
    : null;

  return (
    <Card className="group gap-0 pt-0 transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-black text-white">
        {imagen ? (
          <Image
            src={imagen}
            alt={clase.nombre}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            <div
              aria-hidden
              className="fondo-puntos absolute inset-0 text-white/10"
            />
            <div
              aria-hidden
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="font-heading text-7xl uppercase tracking-wide text-white/20">
                {clase.nombre.charAt(0)}
              </span>
            </div>
          </>
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
        />
        <Badge variant="secondary" className="absolute left-4 top-4">
          {clase.nivel}
        </Badge>
      </div>

      <CardHeader className="pt-5">
        <CardTitle className="font-heading text-2xl uppercase tracking-wide">
          {clase.nombre}
        </CardTitle>
        <CardDescription className="line-clamp-3 leading-6">
          {clase.descripcion}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
        {clase.horarios.slice(0, 3).map((horario) => (
          <span key={horario.id} className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5 text-primary" />
            {DIAS_CORTOS[horario.dia]} {formatearHora(horario.horaInicio)}
          </span>
        ))}
      </CardContent>

      <CardFooter className="mt-auto justify-between gap-3">
        <Link
          href={`/inscripcion?clase=${clase.id}`}
          className={cn(
            buttonVariants({ size: "sm" }),
            "gap-1.5 font-semibold",
          )}
        >
          Inscribite
          <ArrowRight />
        </Link>
        <span className="text-xs text-muted-foreground">
          {clase.horarios.length}{" "}
          {clase.horarios.length === 1 ? "horario" : "horarios"}
        </span>
      </CardFooter>
    </Card>
  );
};
