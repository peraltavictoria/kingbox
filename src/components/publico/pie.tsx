import Link from "next/link";
import { ENLACES_PUBLICOS } from "@/lib/navegacion";
import { Contenedor } from "./contenedor";
import { Logotipo } from "./logotipo";
import { Revelar } from "./revelar";

const ESTILO_ENLACE =
  "text-sm text-white/60 transition-colors hover:text-white";

export const Pie = () => (
  <footer className="border-t border-white/10 bg-black text-white">
    <Contenedor>
      <Revelar
        className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3"
        direccion="arriba"
      >
        <div className="space-y-4">
          <Logotipo />
          <p className="max-w-xs text-sm leading-6 text-white/60">
            Kickboxing, boxing fitness y defensa personal. Entrenamientos para
            todos los niveles.
          </p>
        </div>

        <nav aria-label="Secciones" className="flex flex-col gap-2">
          <p className="font-heading text-lg uppercase tracking-wide text-white/90">
            Secciones
          </p>
          {ENLACES_PUBLICOS.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className={ESTILO_ENLACE}
            >
              {enlace.etiqueta}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2">
          <p className="font-heading text-lg uppercase tracking-wide text-white/90">
            Acceso
          </p>
          <Link href="/inscripcion" className={ESTILO_ENLACE}>
            Inscripción
          </Link>
          <Link href="/admin/login" className={ESTILO_ENLACE}>
            Acceso dueño
          </Link>
        </div>
      </Revelar>
    </Contenedor>

    <div className="border-t border-white/10">
      <Contenedor>
        <Revelar className="flex flex-col gap-2 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>? King Boxing. Todos los derechos reservados.</p>
          <p>Hecho en Argentina.</p>
        </Revelar>
      </Contenedor>
    </div>
  </footer>
);
