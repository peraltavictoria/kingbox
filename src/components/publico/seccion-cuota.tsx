import Link from "next/link";
import { ArrowRight, Check, Landmark, Ticket, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { Contenedor } from "@/components/publico/contenedor";
import { Revelar } from "@/components/publico/revelar";
import { buttonVariants } from "@/components/ui/button";
import type { ConfiguracionPublica } from "@/lib/configuracion";
import { formatearPrecio } from "@/lib/formato";

const textoMonto = (monto: number): string =>
  monto > 0 ? formatearPrecio(monto) : "A confirmar";

const BeneficiosInscripcion = () => (
  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
    <li className="flex items-start gap-2">
      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
      Se abona una sola vez, al sumarte al club.
    </li>
    <li className="flex items-start gap-2">
      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
      Se paga junto con la primera cuota.
    </li>
  </ul>
);

export const SeccionCuota = ({
  configuracion,
}: {
  configuracion: ConfiguracionPublica;
}) => (
  <section
    id="cuota"
    className="scroll-mt-20 overflow-hidden bg-background py-24"
  >
    <Contenedor>
      <Revelar className="max-w-2xl" direccion="izquierda">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary sm:text-sm">
          Membresía
        </p>
        <h2 className="mt-3 font-heading text-5xl uppercase leading-[0.9] sm:text-6xl">
          Cuota e inscripción
        </h2>
        <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
          Sin letra chica: una inscripción única y una cuota mensual. Podés
          pagar en efectivo en el club o por transferencia.
        </p>
      </Revelar>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <Revelar direccion="izquierda" demora={0}>
          <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Inscripción
              </p>
              <Ticket className="size-5 text-primary" />
            </div>
            <p className="mt-6 font-heading text-5xl uppercase leading-none">
              {textoMonto(configuracion.montoInscripcion)}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-primary">
              Pago único
            </p>
            <BeneficiosInscripcion />
          </div>
        </Revelar>

        <Revelar direccion="abajo" demora={120}>
          <div className="flex h-full flex-col rounded-2xl bg-black p-6 text-white ring-1 ring-primary/40">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
                Cuota mensual
              </p>
              <Wallet className="size-5 text-primary" />
            </div>
            <p className="mt-6 font-heading text-5xl uppercase leading-none text-primary">
              {textoMonto(configuracion.cuotaMensual)}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-white/50">
              Por mes
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                Renovás mes a mes.
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                Vence el mismo día de cada mes.
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                Efectivo en el club o transferencia.
              </li>
            </ul>
            <Link
              href="/inscripcion"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 h-11 w-full gap-2 text-base font-semibold",
              )}
            >
              Inscribite
              <ArrowRight />
            </Link>
          </div>
        </Revelar>

        <Revelar direccion="derecha" demora={240}>
          <div className="flex h-full flex-col rounded-2xl border border-border bg-muted/40 p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Transferencia
              </p>
              <Landmark className="size-5 text-primary" />
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Alias</p>
            <p className="mt-1 break-all font-heading text-3xl uppercase tracking-wide">
              {configuracion.aliasTransferencia}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">Titular</p>
            <p className="mt-1 text-base font-semibold">
              {configuracion.titular}
            </p>
            <p className="mt-6 text-sm leading-6 text-muted-foreground">
              Transferí el monto y adjuntá el comprobante al completar la
              inscripción. Si pagás en efectivo, lo registramos en el club.
            </p>
          </div>
        </Revelar>
      </div>
    </Contenedor>
  </section>
);
