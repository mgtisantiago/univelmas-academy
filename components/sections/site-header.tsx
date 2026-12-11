import Link from "next/link";

import { Logo } from "@/components/sections/logo";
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
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-6 md:px-8 lg:h-20">
        <div className="flex items-center gap-10">
          <Link
            href={inicio}
            aria-label={copy.inicio}
            translate="no"
            className="flex shrink-0 items-center gap-1 rounded-md text-sm text-foreground xs:text-base sm:gap-2 sm:text-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo marca={copy.marca} claseMas="anima-logo size-4 xs:size-4.5 sm:size-6" />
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

        <div className="flex items-center gap-1 lg:hidden">
          <Link href={copy.cta.href} className={BOTON}>
            {/* Debajo de 360 px «Ver clase demo» no cabe: va el texto corto. */}
            <span className="xs:hidden">{copy.ctaCorto}</span>
            <span className="hidden xs:inline">{copy.cta.texto}</span>
          </Link>
          <SiteHeaderMovil
            secciones={enlaces}
            entrar={copy.entrar}
            abrir={copy.abrir}
            cerrar={copy.cerrar}
            titulo={copy.titulo}
            claseBoton={buttonVariants({ variant: "ghost", className: "-mr-2.5 size-11 rounded-xl" })}
          />
        </div>
      </div>
    </header>
  );
}

const ENLACE =
  "rounded-sm text-sm text-subtle-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";

/** E1: blanco con texto oscuro. 40 px de alto, como el diseño; 44 de área táctil. */
const BOTON = cn(buttonVariants(), "h-11 rounded-md bg-foreground px-2.5 text-sm sm:px-4 font-bold text-background hover:bg-foreground/90 lg:h-10",
);
