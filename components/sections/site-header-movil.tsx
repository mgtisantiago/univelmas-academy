"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";

import type { Enlace } from "@/content/types";

type SiteHeaderMovilProps = {
  readonly secciones: readonly Enlace[];
  readonly entrar: Enlace;
  readonly abrir: string;
  readonly cerrar: string;
  readonly titulo: string;
  /**
   * Clases del botón ≡, calculadas en el servidor con `buttonVariants`: así
   * cva y tailwind-merge no viajan en el JS del menú.
   */
  readonly claseBoton: string;
};

const cargarPanel = () => import("@/components/sections/menu-movil");

/** El panel (con Base UI) no entra al JS de la página: llega bajo demanda. */
const MenuMovil = dynamic(cargarPanel, { ssr: false });

/**
 * El botón ≡ del menú de celular (prompts/portada.md, P4): la hoja cliente
 * del menú. Es un botón simple; el panel se descarga al acercarse a él
 * (pointer o foco) y se monta al tocarlo (vercel-react-best-practices,
 * `bundle-dynamic-imports` y `bundle-preload`).
 */
export function SiteHeaderMovil({
  secciones,
  entrar,
  abrir,
  cerrar,
  titulo,
  claseBoton,
}: SiteHeaderMovilProps) {
  const [montado, setMontado] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  function precargar() {
    void cargarPanel();
  }

  return (
    <>
      <button
        ref={boton}
        type="button"
        aria-label={abrir}
        aria-haspopup="dialog"
        aria-expanded={abierto}
        onPointerEnter={precargar}
        onFocus={precargar}
        onClick={() => {
          setMontado(true);
          setAbierto(true);
        }}
        className={claseBoton}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
          aria-hidden
        >
          <path d="M4 5h16M4 12h16M4 19h16" />
        </svg>
      </button>

      {montado ? (
        <MenuMovil
          abierto={abierto}
          alCambiar={setAbierto}
          boton={boton}
          secciones={secciones}
          entrar={entrar}
          cerrar={cerrar}
          titulo={titulo}
        />
      ) : null}
    </>
  );
}
