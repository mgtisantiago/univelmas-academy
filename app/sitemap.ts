import type { MetadataRoute } from "next";

import { LOCALES } from "@/lib/i18n";
import { INDEXABLE_PATHS, absolute } from "@/lib/seo";

/**
 * Una entrada por ruta indexable y por locale con contenido real
 * (prompts/seo.md, P3). Las pantallas con `noindex` no entran.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    INDEXABLE_PATHS.map((path) => ({
      url: absolute(`/${locale}${path}`),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
  );
}
