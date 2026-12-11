import type { UiCopy } from "@/content/types";

type LogoProps = {
  /** «univel» + «Academy»; el + va en medio, como SVG. */
  readonly marca: UiCopy["menu"]["marca"];
  /** Tamaño del +. Debe acompañar al tamaño de letra del contenedor. */
  readonly claseMas: string;
};

/**
 * El logo de UnivelMas (P2): «univel», el + y «Academy». Lo usan el menú y el
 * pie. Devuelve sólo las piezas: quien lo usa pone el contenedor flex, el
 * tamaño de letra y el nombre accesible.
 */
export function Logo({ marca, claseMas }: LogoProps) {
  return (
    <>
      <span className="font-medium">{marca.antes}</span>
      <Mas className={claseMas} />
      <span className="font-heading font-extrabold">{marca.despues}</span>
    </>
  );
}

/**
 * El + del logo (P2, nivel B): la geometría del diseño, tal cual. Cada barra
 * lleva su color de temporada y su lado, para armarse al cargar en el menú
 * (`.anima-logo`, P7).
 */
function Mas({ className }: { readonly className: string }) {
  return (
    <svg viewBox="0 0 150 150" aria-hidden className={className}>
      <rect x="61" y="2" width="28" height="68" rx="14" className="fill-season-3" data-lado="arriba" />
      <rect x="2" y="61" width="68" height="28" rx="14" className="fill-season-1" data-lado="izquierda" />
      <rect x="80" y="61" width="68" height="28" rx="14" className="fill-season-4" data-lado="derecha" />
      <rect x="61" y="80" width="28" height="68" rx="14" className="fill-season-2" data-lado="abajo" />
    </svg>
  );
}
