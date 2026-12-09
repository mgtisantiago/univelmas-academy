"use client";

import { useEffect } from "react";

import { getUi } from "@/content/ui";
import { DEFAULT_LOCALE } from "@/lib/i18n";

/*
 * Una frontera de error es Client Component y no recibe params, así que no
 * puede leer el locale de la ruta: `next/root-params` no funciona en cliente.
 * Toma el idioma por defecto. Es la única concesión del refactor y es de la
 * plataforma, no del contenido.
 */
const { error: copy } = getUi(DEFAULT_LOCALE);

/*
 * El aspecto de `buttonVariants({ size: "xl" })` (components/ui/button.tsx),
 * escrito a mano. Esta frontera se descarga en cada visita aunque nada falle:
 * importar `Button` sumaba Base UI, cva y tailwind-merge a todas las páginas
 * (prompts/portada.md, sección 11). Si cambia el botón primario, cambia aquí.
 */
const BOTON =
  "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-transparent bg-primary bg-clip-padding px-6 text-sm font-medium whitespace-nowrap text-primary-foreground transition-colors outline-none select-none hover:bg-primary/80 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 active:translate-y-px motion-reduce:transition-none";

/**
 * Frontera de error de la ruta. Existe para que un fallo no muestre la pantalla
 * por defecto de Next, que está en inglés y no se parece al sitio.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="flex max-w-md flex-col items-center gap-5 text-center">
        <h1 className="text-3xl tracking-tight text-balance">
          {copy.title}
        </h1>
        <p className="text-base leading-relaxed text-pretty text-muted-foreground">
          {copy.body}
        </p>
        <button type="button" onClick={reset} className={BOTON}>
          {copy.retry}
        </button>
      </div>
    </main>
  );
}
