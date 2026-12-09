/**
 * Resolutor del copy de interfaz, sólo para Client Components.
 *
 * `getContent` (content/index.ts) trae todo el sitio de un idioma: en el
 * servidor no pesa, pero un Client Component que lo importe manda al navegador
 * el copy completo de cada pantalla. Este resolutor trae sólo `ui`. Sigue la
 * misma regla: el idioma lo decide quien llama, no el import.
 */

import type { Locale } from "@/lib/i18n";
import type { UiCopy } from "@/content/types";

import { UI as es } from "@/content/es/ui";

const UI: Record<Locale, UiCopy> = { es };

export function getUi(locale: Locale): UiCopy {
  return UI[locale];
}
