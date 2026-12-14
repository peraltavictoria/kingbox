"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ENLACES_PUBLICOS } from "@/lib/navegacion";
import { Contenedor } from "./contenedor";
import { Logotipo } from "./logotipo";

const ESTILO_ENLACE =
  "rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white";

export const Encabezado = () => (
  <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 text-white backdrop-blur">
    <Contenedor className="flex h-16 items-center justify-between gap-4">
      <Logotipo />

      <nav aria-label="Secciones" className="hidden items-center gap-1 md:flex">
        {ENLACES_PUBLICOS.map((enlace) => (
          <Link key={enlace.href} href={enlace.href} className={ESTILO_ENLACE}>
            {enlace.etiqueta}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href="/admin/login"
          className="hidden text-sm font-medium text-white/50 transition-colors hover:text-white md:inline-flex"
        >
          Administrador
        </Link>
        <Link
          href="/inscripcion"
          className={cn(
            buttonVariants({ size: "lg" }),
            "hidden h-10 px-5 text-sm font-semibold sm:inline-flex",
          )}
        >
          Inscribite
        </Link>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="text-white hover:bg-white/10 hover:text-white md:hidden"
              />
            }
          >
            <Menu />
            <span className="sr-only">Abrir menú</span>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="border-white/10 bg-black text-white"
          >
            <SheetHeader>
              <SheetTitle className="text-white">Menú</SheetTitle>
            </SheetHeader>

            <nav aria-label="Secciones" className="flex flex-col gap-1 px-4">
              {ENLACES_PUBLICOS.map((enlace) => (
                <SheetClose
                  key={enlace.href}
                  render={
                    <Link
                      href={enlace.href}
                      className="rounded-lg px-3 py-2.5 text-base font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    />
                  }
                >
                  {enlace.etiqueta}
                </SheetClose>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3 p-4">
              <SheetClose
                render={
                  <Link
                    href="/admin/login"
                    className="inline-flex h-10 w-full items-center justify-center border border-white/20 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  />
                }
              >
                Administrador
              </SheetClose>
              <SheetClose
                render={
                  <Link
                    href="/inscripcion"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-10 w-full text-sm font-semibold",
                    )}
                  />
                }
              >
                Inscribite
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </Contenedor>
  </header>
);
