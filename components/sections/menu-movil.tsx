"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRef, type MouseEvent, type RefObject } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Enlace } from "@/content/types";

export type MenuMovilProps = {
  readonly abierto: boolean;
  readonly alCambiar: (abierto: boolean) => void;
  /** El botón ≡: recibe el foco al cerrar. */
  readonly boton: RefObject<HTMLButtonElement | null>;
  readonly secciones: readonly Enlace[];
  readonly entrar: Enlace;
  readonly cerrar: string;
  readonly titulo: string;
};

/**
 * El panel del menú de celular (prompts/portada.md, P4). Vive aparte del
 * botón para que Base UI (el Dialog) no viaje en el JS de entrada: se descarga
 * cuando la persona se acerca al botón o lo toca (site-header-movil.tsx).
 *
 * Al tocar un enlace, el Dialog se cierra y, cuando termina de cerrarse (ya
 * sin el bloqueo de scroll), la página baja a la sección. El foco queda dentro
 * mientras está abierto y regresa al botón al cerrar.
 */
export default function MenuMovil({
  abierto,
  alCambiar,
  boton,
  secciones,
  entrar,
  cerrar,
  titulo,
}: MenuMovilProps) {
  const destino = useRef<string | null>(null);

  function ir(evento: MouseEvent<HTMLAnchorElement>, href: string) {
    evento.preventDefault();
    destino.current = href;
    alCambiar(false);
  }

  function alTerminar(open: boolean) {
    if (open || destino.current === null) return;
    const href = destino.current;
    destino.current = null;
    // `"#"` todavía no lleva a ningún lado (decisión 28): sólo cierra.
    if (href !== "#") window.location.assign(href);
  }

  return (
    <Dialog open={abierto} onOpenChange={alCambiar} onOpenChangeComplete={alTerminar}>
      <DialogContent
        showCloseButton={false}
        finalFocus={boton}
        className="top-0 left-0 flex h-dvh w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto overscroll-contain rounded-none bg-background p-0 text-base ring-0 sm:max-w-none"
      >
        <div className="flex h-16 items-center justify-between px-6">
          <DialogTitle className="font-heading text-lg font-bold">{titulo}</DialogTitle>
          <DialogClose
            aria-label={cerrar}
            className={buttonVariants({ variant: "ghost", className: "size-11 rounded-xl" })}
          >
            <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} className="size-6" aria-hidden />
          </DialogClose>
        </div>

        <nav aria-label={titulo} className="flex flex-col px-6 pt-6">
          <ul className="flex flex-col">
            {secciones.map((seccion) => (
              <li key={seccion.href}>
                <a
                  href={seccion.href}
                  onClick={(evento) => ir(evento, seccion.href)}
                  className={ENLACE_GRANDE}
                >
                  {seccion.texto}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-border pt-4">
            <a
              href={entrar.href}
              onClick={(evento) => ir(evento, entrar.href)}
              className="flex min-h-11 items-center rounded-md text-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {entrar.texto}
            </a>
          </div>
        </nav>
      </DialogContent>
    </Dialog>
  );
}

const ENLACE_GRANDE =
  "flex min-h-14 items-center rounded-md font-heading text-3xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring";
