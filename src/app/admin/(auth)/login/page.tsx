import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { FormularioLoginAdmin } from "./formulario-login";

async function RedirigirSiHaySesion() {
  const sesion = await auth.api.getSession({ headers: await headers() });
  if (sesion) {
    redirect("/admin/pendientes");
  }
  return null;
}

export default function LoginAdmin() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-4 py-16 text-white">
      <Suspense fallback={null}>
        <RedirigirSiHaySesion />
      </Suspense>
      <div className="w-full max-w-md border border-white/10 bg-white/5 p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          King Boxing
        </p>
        <h1 className="mt-3 font-heading text-5xl uppercase leading-none tracking-wide">
          Panel del dueño
        </h1>
        <p className="mt-4 text-sm leading-6 text-white/60">
          Acceso exclusivo para administrar el club.
        </p>
        <div className="mt-8">
          <FormularioLoginAdmin />
        </div>
      </div>
    </main>
  );
}
