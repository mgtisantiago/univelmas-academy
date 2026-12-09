import Link from "next/link";

import { SiteHeaderMovil } from "@/components/sections/site-header-movil";
import { buttonVariants } from "@/components/ui/button";
import type { UiCopy } from "@/content/types";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  readonly copy: UiCopy["menu"];
  /** Destino del logo: la Portada del idioma de la ruta. */
  readonly inicio: string;
};

/**
 * El menú del sitio (prompts/portada.md, P1, P2 y P8). Server Component: lo
 * único que necesita el navegador es el Dialog de celular, en su propia hoja.
 * Arriba es transparente sobre el billboard y se oscurece al bajar, sólo con
 * CSS (`.menu-sitio`, app/globals.css).
 *
 * «Ver clase demo» va en blanco: excepción E1 de la Portada (PRD v3.3, 3.1).
 */
export function SiteHeader({ copy, inicio }: SiteHeaderProps) {
  const enlaces = [copy.portada, ...copy.secciones];

  return (
    <header className="menu-sitio fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6 md:px-8 lg:h-20">
        <div className="flex items-center gap-10">
          <Link
            href={inicio}
            aria-label={copy.inicio}
            translate="no"
            className="flex shrink-0 items-center gap-1.5 rounded-md text-lg text-foreground sm:gap-2 sm:text-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="font-medium">{copy.marca.antes}</span>
            <Mas className="anima-logo size-5 sm:size-6" />
            <span className="font-heading font-extrabold">{copy.marca.despues}</span>
          </Link>

          <nav aria-label={copy.navegacion} className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {enlaces.map((enlace) => {
                const actual = enlace.href === copy.portada.href;
                return (
                  <li key={enlace.href}>
                    <a
                      href={enlace.href}
                      aria-current={actual ? "page" : undefined}
                      className={cn(ENLACE, actual && "font-bold text-foreground")}
                    >
                      {enlace.texto}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={copy.entrar.href} className={cn(ENLACE, "text-muted-foreground")}>
            {copy.entrar.texto}
          </a>
          <Link href={copy.cta.href} className={BOTON}>
            {copy.cta.texto}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href={copy.cta.href} className={BOTON}>
            {copy.cta.texto}
          </Link>
          <SiteHeaderMovil
            secciones={enlaces}
            entrar={copy.entrar}
            abrir={copy.abrir}
            cerrar={copy.cerrar}
            titulo={copy.titulo}
            claseBoton={buttonVariants({ variant: "ghost", className: "size-11 rounded-xl" })}
          />
        </div>
      </div>
    </header>
  );
}

/**
 * El + del logo (P2, nivel B): la geometría del diseño, tal cual. Cada barra
 * lleva su color de temporada y su `--i`, para armarse al cargar (P7).
 */
function Mas({ className }: { readonly className?: string }) {
  return (
    <svg viewBox="0 0 150 150" aria-hidden className={className}>
      <rect x="61" y="2" width="28" height="68" rx="14" className="fill-season-3" data-lado="arriba" />
      <rect x="2" y="61" width="68" height="28" rx="14" className="fill-season-1" data-lado="izquierda" />
      <rect x="80" y="61" width="68" height="28" rx="14" className="fill-season-4" data-lado="derecha" />
      <rect x="61" y="80" width="28" height="68" rx="14" className="fill-season-2" data-lado="abajo" />
    </svg>
  );
}

const ENLACE =
  "rounded-sm text-sm text-subtle-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";

/** E1: blanco con texto oscuro. 40 px de alto, como el diseño; 44 de área táctil. */
const BOTON = cn(buttonVariants(), "h-11 rounded-md bg-foreground px-3 text-sm sm:px-4 font-bold text-background hover:bg-foreground/90 lg:h-10",
);
