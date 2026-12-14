"use client";

import { useState, useTransition } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-cliente";

type Errores = {
  correo?: string;
  clave?: string;
};

const FORMATO_CORREO = /^S+@S+.S{2,}$/;

function validar(correo: string, clave: string) {
  const errores: Errores = {};
  if (!correo.trim()) {
    errores.correo = "Ingresá tu correo.";
  } else if (!FORMATO_CORREO.test(correo.trim())) {
    errores.correo = "Revisá el correo.";
  }
  if (!clave) {
    errores.clave = "Ingresá tu contraseña.";
  }
  return errores;
}

export function FormularioLoginAdmin() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [visible, setVisible] = useState(false);
  const [errores, setErrores] = useState<Errores>({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [pendiente, iniciar] = useTransition();

  async function entrar(email: string, password: string) {
    const { error } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/admin/pendientes",
    });

    if (error) {
      setErrorGeneral(error.message ?? "No se pudo iniciar sesión.");
      return;
    }

    router.push("/admin/pendientes");
    router.refresh();
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const encontrados = validar(correo, clave);
    setErrores(encontrados);
    setErrorGeneral("");

    if (Object.keys(encontrados).length > 0) {
      return;
    }

    iniciar(async () => {
      await entrar(correo.trim(), clave);
    });
  }

  function entrarDemo() {
    setErrores({});
    setErrorGeneral("");
    iniciar(async () => {
      await entrar("dueno@kingboxing.com", "KingBoxing2026!");
    });
  }

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      <div className="space-y-2">
        <Label htmlFor="correo" className="text-white/80">
          Correo
        </Label>
        <Input
          id="correo"
          name="correo"
          type="email"
          autoComplete="username"
          placeholder="dueno@kingboxing.com"
          value={correo}
          onChange={(evento: ChangeEvent<HTMLInputElement>) => {
            setCorreo(evento.target.value);
            setErrores((actual) => ({ ...actual, correo: undefined }));
          }}
          aria-invalid={errores.correo ? true : undefined}
          className="border-white/15 bg-black/30 text-white placeholder:text-white/30"
        />
        {errores.correo ? (
          <p className="text-sm text-red-400">{errores.correo}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="clave" className="text-white/80">
          Contraseña
        </Label>
        <div className="relative">
          <Input
            id="clave"
            name="clave"
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            value={clave}
            onChange={(evento: ChangeEvent<HTMLInputElement>) => {
              setClave(evento.target.value);
              setErrores((actual) => ({ ...actual, clave: undefined }));
            }}
            aria-invalid={errores.clave ? true : undefined}
            className="border-white/15 bg-black/30 pr-10 text-white placeholder:text-white/30"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setVisible((valor) => !valor)}
            aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
            className="absolute right-1 top-1/2 -translate-y-1/2 text-white/70 hover:bg-white/10 hover:text-white"
          >
            {visible ? <EyeOff /> : <Eye />}
          </Button>
        </div>
        {errores.clave ? (
          <p className="text-sm text-red-400">{errores.clave}</p>
        ) : null}
      </div>

      {errorGeneral ? (
        <p role="alert" className="text-sm text-red-400">
          {errorGeneral}
        </p>
      ) : null}

      <Button type="submit" disabled={pendiente} className="w-full">
        {pendiente ? "Ingresando..." : "Ingresar"}
      </Button>

      <div className="border-t border-white/10 pt-4">
        <p className="mb-3 text-xs text-white/50">
          Acceso demo para ver el panel (portfolio).
        </p>
        <Button
          type="button"
          variant="outline"
          disabled={pendiente}
          onClick={entrarDemo}
          className="w-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
        >
          Entrar como dueño (demo)
        </Button>
      </div>
    </form>
  );
}
