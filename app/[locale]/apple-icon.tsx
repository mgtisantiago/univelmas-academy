import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { LOCALES } from "@/lib/i18n";
import { BRAND_BACKGROUND, ICON_PATH } from "@/lib/seo";

/**
 * Ícono de pantalla de inicio en iPhone (prompts/seo.md, P14). iOS no acepta
 * SVG: se pinta el + cuadrado (`public/icono.svg`) a sangre en un PNG de 180 × 180 en el build. Vive bajo
 * `[locale]` porque `/apple-icon`, sin extensión, lo redirigiría el proxy.
 */

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Una imagen por idioma, generada en el build: no se pinta en cada visita. */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const logo = await readFile(join(process.cwd(), "public", ICON_PATH), "base64");
const logoSrc = `data:image/svg+xml;base64,${logo}`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: BRAND_BACKGROUND }}>
        <img src={logoSrc} alt="" width={size.width} height={size.height} />
      </div>
    ),
    size,
  );
}
