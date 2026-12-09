import type { MetadataRoute } from "next";

import { LOCALES } from "@/lib/i18n";
import { PRIVATE_PATHS, absolute } from "@/lib/seo";

/**
 * Las pantallas con sesión no se rastrean (prompts/seo.md, P3). La Clase demo
 * no va aquí a propósito: se deja rastrear para que Google lea su `noindex`.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: LOCALES.flatMap((locale) =>
        PRIVATE_PATHS.map((path) => `/${locale}${path}`),
      ),
    },
    sitemap: absolute("/sitemap.xml"),
  };
}
