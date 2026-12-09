import { notFound } from "next/navigation";

/**
 * Atrapa toda ruta inexistente bajo un idioma para que muestre el 404 propio,
 * dentro del layout, y no el de Next en inglés (prompts/seo.md, P12). Las rutas
 * de las pantallas, cuando existan, ganan sobre esta sin tocarla.
 */
export default function Resto(): never {
  notFound();
}
