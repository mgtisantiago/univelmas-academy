/**
 * Textos de metadata y de datos estructurados (prompts/seo.md, P1, P2, P4 y P5).
 *
 * Viven aquí y no en `lib/seo.ts` porque son idioma. `lib/seo.ts` se queda con
 * lo que no lo es: la URL canónica, las rutas indexables y la forma del JSON-LD.
 * La descripción usa la promesa de PRD v3.3 (prompts/portada.md, P19).
 * Todo dato sale de PRD 3.2; nada se inventa salvo el nombre del curso, que es
 * propuesta (el PRD no le da nombre al programa).
 */

import type { SeoCopy } from "@/content/types";

const DESCRIPTION =
  "Domina y avanza en hablar inglés, con clases en vivo en formato de serie. $550.00 MXN al mes con IVA, sin contratos.";

export const SEO: SeoCopy = {
  siteDescription: DESCRIPTION,

  home: {
    title: "UnivelMas Academy",
    socialTitle: "Inglés en vivo",
    ogLocale: "es_MX",
  },

  organization: {
    description: DESCRIPTION,
  },

  course: {
    name: "Inglés en vivo de 12 meses para estudiantes de 11 a 15 años",
    description:
      "Domina y avanza en hablar inglés, con clases en vivo en formato de serie.",
    priceCategory: "Mensualidad",
  },

  share: {
    imageAlt: "Logo de UnivelMas Academy",
  },
} as const;
