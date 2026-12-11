"use client";

import { useEffect, useRef, type ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Sección que rueda como apertura de película cada vez que entra a la
 * pantalla. Este componente sólo pone la marca `data-pelicula`; toda la
 * secuencia vive en `app/globals.css` (bloque «Película»).
 *
 * - `lista`: la sección está fuera de la pantalla. Las tomas esperan a oscuras.
 * - `rueda`: la sección entró a la pantalla. Corre la secuencia.
 *
 * Cuando la sección sale por completo, vuelve a `lista` y la próxima entrada
 * rueda de nuevo. Sin JS o con movimiento reducido no hay marca: el texto se
 * ve completo y quieto. Si ya estaba a la vista al cargar (al recargar en esa
 * parte), se queda quieta hasta que salga de la pantalla.
 */
export function Pelicula({ className, children, ...props }: ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const escena = ref.current;
    if (!escena) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada) return;
        if (!entrada.isIntersecting) {
          escena.dataset.pelicula = "lista";
        } else if (entrada.intersectionRatio >= 0.15 && escena.dataset.pelicula === "lista") {
          escena.dataset.pelicula = "rueda";
        }
      },
      { threshold: [0, 0.15] },
    );
    observador.observe(escena);
    return () => observador.disconnect();
  }, []);

  return (
    <section ref={ref} className={cn("relative overflow-clip", className)} {...props}>
      <div
        aria-hidden
        data-toma="velo"
        className="pointer-events-none absolute inset-0 z-10 bg-background opacity-0"
      />
      {children}
    </section>
  );
}
