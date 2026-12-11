import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { getContent } from "@/content";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/i18n";
import { BRAND_BACKGROUND, LOGO_PATH, LOGO_RATIO } from "@/lib/seo";

/**
 * Imagen para compartir en Facebook, WhatsApp y X (prompts/seo.md, P5): el logo
 * horizontal centrado sobre el fondo del sitio, en su proporción real y sin
 * texto encima. Facebook y WhatsApp no
 * aceptan SVG, así que se pinta a PNG en el build.
 */

/**
 * `alt` se exporta estático y sale del idioma por defecto. Con un segundo
 * idioma se cambia a `generateImageMetadata`.
 */
export const alt = getContent(DEFAULT_LOCALE).seo.share.imageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Una imagen por idioma, generada en el build: no se pinta en cada visita. */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const logo = await readFile(join(process.cwd(), "public", LOGO_PATH), "base64");
const logoSrc = `data:image/svg+xml;base64,${logo}`;

/** Ancho del logo: deja margen a los lados; el alto sale de su proporción. */
const logoWidth = 880;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND_BACKGROUND,
        }}
      >
        <img src={logoSrc} alt="" width={logoWidth} height={Math.round(logoWidth / LOGO_RATIO)} />
      </div>
    ),
    size,
  );
}
