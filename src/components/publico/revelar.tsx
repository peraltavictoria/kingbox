"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "cn";

export const Revelar = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) {
      return;
    }

    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducir.matches) {
      return;
    }

    const actualizar = (entrada?: IntersectionObserverEntry) => {
      if (entrada) {
        setVisible(entrada.isIntersecting);
        return;
      }
      const rect = nodo.getBoundingClientRect();
      const alto = window.innerHeight || document.documentElement.clientHeight;
      setVisible(rect.top < alto * 0.92 && rect.bottom > alto * 0.08);
    };

    const marco = window.requestAnimationFrame(() => {
      actualizar();
    });

    const observador = new IntersectionObserver(
      ([entrada]) => {
        actualizar(entrada);
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observador.observe(nodo);

    return () => {
      window.cancelAnimationFrame(marco);
      observador.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
};
