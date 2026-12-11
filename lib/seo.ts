/**
 * Helpers de metadata y datos estructurados (AGENTS §11, prompts/seo.md).
 */

import type { SeoCopy } from "@/content/types";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/i18n";

/**
 * URL canónica del sitio. En local cae a localhost para que metadataBase y el
 * sitemap sigan resolviendo; en Netlify se da de alta por contexto (AGENTS §14).
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE_NAME = "UnivelMas Academy";

/** El logo horizontal del UI kit (352 × 56), verbatim en `public/` (prompts/seo.md, nivel B). */
export const LOGO_PATH = "/logo.svg";

/** Proporción del logo horizontal: quien lo pinte debe respetarla para no deformarlo. */
export const LOGO_RATIO = 352 / 56;

/**
 * El + solo, cuadrado, sobre el fondo del sitio. Es el ícono de la pestaña
 * (`app/icon.svg` es copia exacta), el de iPhone y el logo para Google, que
 * pide un logo cuadrado de al menos 112 px.
 */
export const ICON_PATH = "/icono.svg";

/**
 * El background de PRD 3.1 para lo que no puede leer CSS: `themeColor` y las
 * imágenes de `ImageResponse` (prompts/tokens.md, P8). Es copia de
 * `--background` en `app/globals.css`: si uno cambia, cambia el otro.
 */
export const BRAND_BACKGROUND = "#0F0F0F";

/**
 * Rutas que se indexan y van al sitemap, sin el prefijo de idioma
 * (prompts/seo.md, P3). Cada pantalla indexable se suma aquí cuando se
 * construye; hoy sólo existe la Portada.
 */
export const INDEXABLE_PATHS = [""] as const;

/** Rutas con sesión: nunca se indexan ni se rastrean (AGENTS §11). */
export const PRIVATE_PATHS = ["/apartar", "/mi-lugar"] as const;

export function absolute(path: string): string {
  return new URL(path, SITE_URL).toString();
}

/** `alternates.languages` con una entrada por locale con contenido real. */
export function languageAlternates(path = ""): Record<string, string> {
  return Object.fromEntries(
    LOCALES.map((locale) => [locale, absolute(`/${locale}${path}`)]),
  );
}

/**
 * Serializa JSON-LD para un `<script>`. `JSON.stringify` no escapa `<`, y un
 * `</script>` dentro de un valor cerraría la etiqueta; por eso se reemplaza por
 * su equivalente unicode, como recomienda la guía de Next.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function educationalOrganizationJsonLd(seo: SeoCopy) {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_NAME,
    url: absolute(`/${DEFAULT_LOCALE}`),
    description: seo.organization.description,
    logo: absolute(ICON_PATH),
  } as const;
}

export function courseJsonLd(seo: SeoCopy) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: seo.course.name,
    description: seo.course.description,
    inLanguage: "en",
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      url: absolute(`/${DEFAULT_LOCALE}`),
    },
    offers: {
      "@type": "Offer",
      price: "500.00",
      priceCurrency: "MXN",
      category: seo.course.priceCategory,
    },
  } as const;
}
