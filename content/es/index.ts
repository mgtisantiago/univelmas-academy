/**
 * El paquete de contenido en español.
 *
 * Los archivos siguen separados por tema y aquí se arman en la forma única que
 * declara `content/types.ts`. El `satisfies` de la última línea convierte un
 * campo olvidado en un error de compilación.
 */

import type { SiteContent } from "@/content/types";

import { PORTADA } from "@/content/es/portada";
import { SEO } from "@/content/es/seo";
import { UI } from "@/content/es/ui";

export const es = {
  portada: PORTADA,
  ui: UI,
  seo: SEO,
} satisfies SiteContent;
