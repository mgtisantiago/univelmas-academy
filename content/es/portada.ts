/**
 * Copy de la Portada (prompts/portada.md v8, P8).
 *
 * Origen de los textos:
 * - `design/portada-version-c.html`, el diseño de Santiago: se copia letra por
 *   letra, con sus palabras en color (E2).
 * - PRD 3.2 y 6.1: las preguntas frecuentes y los datos del plan.
 * - Lo marcado como propuesta, en la voz de AGENTS §1.
 */

import type { PortadaCopy } from "@/content/types";

const PRECIO = "$550.00 MXN";

export const PORTADA: PortadaCopy = {
  /* 1 · Billboard. */
  billboard: {
    rotulo: "Estreno · Serie original",
    /* PRD v3.3, 6.1 (E3). */
    promesa: "Domina y avanza en hablar inglés, con clases en vivo en formato de serie",
    enVivo: "En vivo - 11 a 15 años",
    ficha: ["4 temporadas", "Grupos de 8"],
    /* El tráiler lleva subtítulos (PRD 3.1). Nombre accesible: propuesta. */
    cc: { texto: "CC", etiqueta: "Con subtítulos" },
    precio: PRECIO,
    precioDetalle: "al mes con IVA, congelado 12 meses",
    /* E5: la Portada lleva sólo «Sin contratos». */
    sinContratos: "Sin contratos",
    masInfo: { texto: "Más información", href: "#metodo" },
  },

  /* 2 · Tráiler (E4; valores provisionales, H4). */
  trailer: {
    rotulo: "Tráiler · 2:00 min · Subtítulos en español",
    titulo: { antes: "Un poco de nuestra ", resalta: "historia", color: 1, despues: "" },
    texto: [
      "Soy Santiago, papá como tú y no una academia de idiomas.",
      "Mis hijos aprendieron inglés con este método. Mi propósito es ayudar a que tu hijo lo logre también.",
    ],
    boton: "Ver tráiler · 2:00",
    /* H3: sin ID todavía. */
    youtubeId: null,
    nombreVideo: "Así aprendemos inglés",
    etiqueta: "Reproducir tráiler: Así aprendemos inglés, 2 minutos",
    /* PRD 6.2. */
    error: "El video no cargó. Tócalo para intentar de nuevo.",
  },

  /* 3 · ¿A dónde se va su tiempo? (`docs/narrativa.md`). */
  tiempo: {
    titulo: "¿A dónde se va su tiempo?",
    bueno: [
      "Tienen tiempo para su serie favorita.",
      "Para jugar, el deporte y dibujar.",
      "Es fantástico.",
    ],
    fila: "Continuar viendo",
    filaAparte: "Su semana",
    mosaicos: [
      { texto: "Su serie favorita", avance: 92, color: 4, icono: "serie" },
      { texto: "Jugar", avance: 78, color: 1, icono: "jugar" },
      { texto: "Deporte", avance: 60, color: 2, icono: "deporte" },
      { texto: "Dibujar", avance: 45, color: 3, icono: "dibujar" },
    ],
    vacio: "¿El resto del tiempo?",
    frase: [
      "Pero sin rumbo, ese tiempo se va frente a una pantalla.",
      "Y no sabemos cómo aprovecharlo.",
    ],
  },

  /* 4 · Temporadas (`docs/funcionamiento.md` 4). */
  temporadas: {
    titulo: "Un año, cuatro temporadas",
    entrada:
      "Cada temporada es una historia de 12 semanas. Y termina cuando tu hijo presenta su propio proyecto.",
    lista: [
      {
        codigo: "T1",
        nombre: "Who am I?",
        logra: "Se presenta y habla de sí mismo.",
        proyecto: "Un video de 1 minuto, “Meet me”.",
        rotulo: "Temporada 1 · 12 semanas",
        motivo: "/ilustraciones/motivo-1.svg",
      },
      {
        codigo: "T2",
        nombre: "My world",
        logra: "Habla de su rutina y de su mundo.",
        proyecto: "Un tour en video por un lugar de su ciudad.",
        rotulo: "Temporada 2 · 12 semanas",
        motivo: "/ilustraciones/motivo-2.svg",
      },
      {
        codigo: "T3",
        nombre: "My stories",
        logra: "Cuenta lo que hizo.",
        proyecto: "Una historia de 2 minutos.",
        rotulo: "Temporada 3 · 12 semanas",
        motivo: "/ilustraciones/motivo-3.svg",
      },
      {
        codigo: "T4",
        nombre: "My future",
        logra: "Hace planes.",
        proyecto: "Una presentación final con todo lo aprendido.",
        rotulo: "Temporada 4 · 12 semanas",
        motivo: "/ilustraciones/motivo-4.svg",
      },
    ],
    lograEtiqueta: "Qué logra",
    proyectoEtiqueta: "Proyecto",
    proyectoPrefijo: "Proyecto: ",
    /* H7: sin pantalla todavía. Se ve. */
    conoceMas: { texto: "Conoce las 4 temporadas →", href: "#" },
  },

  /* 5 · Método (`docs/funcionamiento.md` 2). */
  metodo: {
    titulo: { antes: "Cada semana, un ", resalta: "episodio", color: 4, despues: " en tres partes" },
    entrada:
      "Aquí el inglés se vive por temporadas. Y no lo hacen solos. Van en grupo, con chicos y chicas de su edad.",
    /* Propuesta. */
    partesEtiqueta: "Las tres partes de un episodio",
    partes: [
      {
        etiqueta: "Parte 1 de 3",
        /* Propuesta: nombre accesible. */
        nombre: "Parte 1 de 3: corregir un post en inglés",
        muestra: {
          tipo: "post",
          nombre: "Mr. Iggy",
          usuario: "@mr.iggy",
          antes: "She",
          quitado: "are",
          puesto: "is",
          despues: "my best friend #friends",
        },
      },
      {
        etiqueta: "Parte 2 de 3",
        nombre: "Parte 2 de 3: completar una frase",
        muestra: { tipo: "hueco", antes: "I’m", despues: "from Mérida." },
      },
      {
        etiqueta: "Parte 3 de 3",
        nombre: "Parte 3 de 3: presentarse al grupo",
        muestra: { tipo: "show", rotulo: "Show and tell", renglones: ["I’m Luis.", "I’m a gamer."] },
      },
    ],
    reglas: {
      rotulo: "Reglas",
      titulo: "Lleva años de inglés. Hablarlo, todavía no.",
      intro: "Por eso, cuatro reglas que no cambian:",
      lista: [
        { texto: "Ninguna clase termina sin que todos hayan hablado.", icono: "hablar" },
        { texto: "Explicamos los conceptos de forma divertida y ágil.", icono: "agil" },
        { texto: "En clase, inglés al menos el 80 % del tiempo.", icono: "ingles" },
        { texto: "Equivocarse está bien. Dejar de intentar, no.", icono: "intentar" },
      ],
    },
    /* H7: sin pantalla todavía. Se ve. */
    conoceMas: { texto: "Conoce el método completo →", href: "#" },
  },

  /* 6 · Los protagonistas. */
  protagonistas: {
    titulo: "Los protagonistas de esta serie",
    filas: [
      {
        titulo: "En escena: Estudiantes",
        cifra: "60 min",
        frase: "Clases en vivo.",
        lista: [
          "Habla en cada clase, sin excepción.",
          "Un proyecto al cerrar cada temporada.",
          "Practica en casa, a su ritmo.",
        ],
      },
      {
        titulo: "Detrás de cámaras: Padres de familia",
        cifra: "30 min",
        frase: "A la semana. No necesitas saber inglés.",
        lista: [
          "Lo ves presentar al cerrar cada temporada.",
          "Sabes qué pasa cada semana.",
          "Cada mes, sabes cómo va.",
        ],
      },
    ],
  },

  /* 7 · La herencia (`docs/narrativa.md`). */
  herencia: {
    titulo: "Una herencia que abre puertas",
    intro: "Alguna vez escuché esta frase:",
    cita: "«Los límites de tu lenguaje son los límites de tu mundo».",
    renglones: [
      "Todos queremos dejarles algo.",
      "No hablo de una casa ni de dinero.",
      "Hablo de algo que nadie les puede quitar.",
    ],
    remate: "Hablar inglés.",
  },

  /* 8 · Plan (PRD 3.2, «Qué incluye»). */
  plan: {
    titulo: { antes: "Un solo plan, todo ", resalta: "incluido", color: 3, despues: "" },
    frase: "Clases en vivo, no videos grabados.",
    cabecera: "Plan mensual",
    precio: PRECIO,
    precioDetalle: "al mes con IVA, congelado 12 meses",
    ancla: "Menos de $50.00 MXN por clase",
    renglones: [
      { etiqueta: "Clases en vivo", valor: "12 al mes", incluido: false },
      { etiqueta: "Grupo", valor: "Máximo 8 estudiantes", incluido: false },
      { etiqueta: "Reporte mensual", valor: "Incluido", incluido: true },
      { etiqueta: "Evaluación al final de cada temporada", valor: "Incluido", incluido: true },
      { etiqueta: "Guías para practicar en casa", valor: "Incluido", incluido: true },
    ],
    pie: "Sin contratos: dejas de pagar cuando quieras.",
  },

  /* 9 · Contador (PRD 6.1 y 6.3). */
  contador: {
    rotulo: "Funciones disponibles",
    /* El singular es propuesta. */
    total: (quedan) => (quedan === 1 ? "Queda 1 lugar" : `Quedan ${quedan} lugares`),
    bajada: "Grupos de 8 personas.",
    ocupado: "Ocupado",
    libre: "Libre",
    pantalla: "Pantalla",
    quedanDe: (quedan, cupo) => `Quedan ${quedan} de ${cupo}`,
    sinGruposTitulo: "Horarios",
    sinGrupos: "Por ahora no hay grupos abiertos.",
  },

  /*
   * 10 · Preguntas (PRD 3.2, letra por letra). «¿Qué equipo necesita?» va
   * primero y abierta, como el diseño (E8); las demás, en el orden del PRD.
   */
  preguntas: {
    titulo: "Preguntas frecuentes",
    lista: [
      {
        pregunta: "¿Qué equipo necesita?",
        respuesta:
          "Computadora, tableta o celular con cámara, micrófono e internet estable.",
      },
      {
        pregunta: "¿Qué pasa si mi hijo falta?",
        respuesta:
          "El episodio y sus actividades quedan en Classroom para que se ponga al día antes de la siguiente clase.",
      },
      {
        pregunta: "¿Para qué nivel es?",
        respuesta:
          "Para quien empieza desde cero, sabe lo básico o ya conversa un poco. En la prueba de nivel vemos desde dónde empieza tu hijo.",
      },
      {
        pregunta: "¿Cómo me doy de baja?",
        respuesta: "Sin contratos ni permanencia: dejas de pagar cuando quieras.",
      },
      {
        pregunta: "¿Cómo se paga?",
        respuesta:
          "Por transferencia, $550.00 MXN el día 1 de cada mes; el primer mes, en los 3 días después de apartar. Si necesitas factura, la pides por WhatsApp.",
      },
      {
        pregunta: "¿Hay semanas libres?",
        respuesta:
          "Sí, 4: dos en Navidad, Semana Santa y la primera de julio. En ellas tu hijo repasa por su cuenta con las guías en video.",
      },
    ],
  },

  /* 11 · Cierre (AGENTS §1) y acceso. */
  cierre: {
    frase: {
      antes: "Si crees que puedes hacer un poco más… vamos por un ",
      resalta: "nivel más",
      color: 4,
      despues: "",
    },
  },
  acceso: {
    titulo: "¿Ya te registraste?",
    linea: "Entra para ver su lugar y lo que sigue.",
    /* H11: destino pendiente del prompt de la sesión. Se ve. */
    boton: { texto: "Entrar", href: "#" },
  },
};
