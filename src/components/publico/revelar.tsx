"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Direccion = "abajo" | "arriba" | "izquierda" | "derecha";

const oculto: Record<Direccion, string> = {
  abajo: "translate-y-14 opacity-0",
  arriba: "-translate-y-14 opacity-0",
  izquierda: "-translate-x-14 opacity-0",
  derecha: "translate-x-14 opacity-0",
};

export const Revelar = ({
  children,
  className,
  direccion = "abajo",
  demora = 0,
}: {
  children: ReactNode;
  className?: string;
  direccion?: Direccion;
  demora?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) {
      return;
    }

    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducir.matches) {
      const marco = window.requestAnimationFrame(() => {
        setVisible(true);
      });
      return () => window.cancelAnimationFrame(marco);
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        setVisible(entrada.isIntersecting);
      },
      { threshold: 0.1, rootMargin: "-8% 0px -8% 0px" },
    );

    observador.observe(nodo);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${demora}ms` : "0ms" }}
      className={cn(
        "transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity]",
        visible ? "translate-x-0 translate-y-0 opacity-100" : oculto[direccion],
        className,
      )}
    >
      {children}
    </div>
  );
};
