/**
 * Copy que se repite en toda página y no pertenece a ninguna pantalla del
 * recorrido: el salto al contenido, las dos pantallas de sistema, el menú y el
 * pie.
 *
 * Salto y pantallas de sistema: propuesta P9 de prompts/seo.md. Menú y pie:
 * prompts/portada.md, P2, P8 y P17, con el texto de la Versión C; «Ver clase demo», «Entrar» y «Aviso de
 * privacidad» los nombra el PRD, lo demás es propuesta en la voz de AGENTS §1.
 */

import type { UiCopy } from "@/content/types";

export const UI: UiCopy = {
  /** Primer elemento enfocable del documento. */
  skipLink: "Saltar al contenido",

  /** Frontera de error: evita la pantalla por defecto de Next, en inglés. */
  error: {
    title: "La página no cargó",
    body: "Vuelve a intentarlo en un momento. Lo que escribiste no se pierde.",
    retry: "Intentar de nuevo",
  },

  notFound: {
    eyebrow: "Error 404",
    title: "Esta página no existe",
    body: "Puede que el enlace esté incompleto. Desde la portada sigues donde ibas.",
    cta: "Ir a la portada",
  },

  menu: {
    navegacion: "Principal",
    inicio: "UnivelMas Academy, inicio",
    marca: { antes: "univel", despues: "Academy" },
    portada: { texto: "Inicio", href: "/es" },
    /* D5: llevan a su sección de la Portada mientras no tengan pantalla. */
    secciones: [
      { texto: "Método", href: "/es#metodo" },
      { texto: "Temporadas", href: "/es#temporadas" },
      { texto: "Precio", href: "/es#precio" },
    ],
    /* H11: destino pendiente del prompt de la sesión. Se ve (decisión 28). */
    entrar: { texto: "Entrar", href: "#" },
    /* La ruta cae en el 404 hasta el prompt de Registro (P19). */
    cta: { texto: "Ver clase demo", href: "/es/registro" },
    /* Aprobado por Santiago: a menos de 360 px «Ver clase demo» no cabe. */
    ctaCorto: "Clase demo",
    abrir: "Abrir menú",
    cerrar: "Cerrar menú",
    titulo: "Menú",
  },

  footer: {
    navegacion: "Pie",
    /* H10: el texto de la Versión C. */
    sobre: {
      titulo: "Sobre nosotros",
      texto:
        "Un programa de inglés en línea, con clases en vivo. Lo creó Santiago, un papá cuyos hijos aprendieron inglés con este método y concepto.",
    },
    /* H2: `"#"` mientras no haya dirección (decisión 11). */
    redes: [
      { red: "facebook", etiqueta: "UnivelMas en Facebook", href: "#" },
      { red: "instagram", etiqueta: "UnivelMas en Instagram", href: "#" },
      { red: "youtube", etiqueta: "UnivelMas en YouTube", href: "#" },
    ],
    enlaces: [
      { texto: "Método", href: "/es#metodo" },
      { texto: "Temporadas", href: "/es#temporadas" },
      { texto: "Precio", href: "/es#precio" },
      { texto: "Preguntas frecuentes", href: "/es#preguntas" },
      /* H11: abrirá la ventana que trae Registro (PRD 3.2). Se ve (decisión 28). */
      { texto: "Aviso de privacidad", href: "#" },
    ],
    marca: "UnivelMas Academy",
  },
} as const;
