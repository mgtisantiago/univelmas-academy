/**
 * Copy de la Portada (prompts/portada.md v9, P8).
 *
 * Origen de los textos:
 * - `design/portada-version-c.html`, el diseño de Santiago: se copia letra por
 *   letra, con sus palabras en color (E2).
 * - PRD 3.2 y 6.1: las preguntas frecuentes y los datos del plan.
 * - Lo marcado como propuesta, en la voz de AGENTS §1.
 */

import type { PortadaCopy } from "@/content/types";

const PRECIO = "$500.00 MXN";

export const PORTADA: PortadaCopy = {
  /* 1 · Billboard. */
  billboard: {
    rotulo: "Estreno · Modalidad en línea",
    promesa: "Habla inglés con clases en vivo en formato de serie",
    enVivo: "En vivo",
    cc: { texto: "CC", etiqueta: "Con subtítulos" },
    ficha: ["4 temporadas"],
    precioDetalle: "Avanza episodio por episodio mientras practicas conversación real",
    sinContratos: `${PRECIO} al mes con IVA incluido, congelado por 12 meses. Sin contratos`,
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
      "Cada temporada es una historia de 12 semanas (3 meses). Termina cuando tu hijo presenta su propio proyecto.",
    lista: [
      {
        codigo: "T1",
        nombre: "Who am I?",
        logra: "Se presenta y habla de sí mismo.",
        proyecto: "Un video fantástico, “Meet me”.",
        antojo: "Las primeras frases que dice sin pensarlo dos veces.",
        rotulo: "Temporada 1 · 12 semanas",
        motivo: "/ilustraciones/motivo-1.svg",
      },
      {
        codigo: "T2",
        nombre: "My world",
        logra: "Habla de su rutina y de su mundo.",
        proyecto: "Un tour en video por un lugar que le gusta enseñar.",
        antojo: "Lo que hace cada día, lo que sabe hacer, lo que le gustaría.",
        rotulo: "Temporada 2 · 12 semanas",
        motivo: "/ilustraciones/motivo-2.svg",
      },
      {
        codigo: "T3",
        nombre: "My stories",
        logra: "Cuenta lo que hizo.",
        proyecto: "Una historia increíble.",
        antojo: "El partido, el viaje, lo que pasó el fin de semana. Ahora lo cuenta en inglés.",
        rotulo: "Temporada 3 · 12 semanas",
        motivo: "/ilustraciones/motivo-3.svg",
      },
      {
        codigo: "T4",
        nombre: "My future",
        logra: "Hace planes.",
        proyecto: "Una presentación final.",
        antojo: "Qué quiere ser y a dónde quiere ir. Compara, decide y lo dice en inglés.",
        rotulo: "Temporada 4 · 12 semanas",
        motivo: "/ilustraciones/motivo-4.svg",
      },
    ],
    lograEtiqueta: "Qué logra",
    proyectoEtiqueta: "Proyecto",
    /* H7: sin pantalla todavía. Se ve. */
    conoceMas: { texto: "Conoce las 4 temporadas →", href: "#" },
  },

  /* 5 · Método (`docs/funcionamiento.md` 2). */
  metodo: {
    titulo: { antes: "Cada semana, un ", resalta: "episodio", color: 4, despues: " en tres partes" },
    entrada:
      "Aquí el inglés se vive por temporadas. Y no lo hacen solos. Van en grupo, con estudiantes de su edad.",
    /* Propuesta. */
    partesEtiqueta: "Las tres partes de un episodio",
    partes: [
      {
        etiqueta: "Parte 1 de 3",
        /* Propuesta: nombre accesible. */
        nombre: "Parte 1 de 3: explicar. Ejemplo: corregir un post",
        muestra: {
          tipo: "post",
          /* Elegido por Santiago: el reto es encontrar y arreglar el error. */
          rotulo: "Fix it",
          nombre: "Mr. Iggy",
          usuario: "@mr.iggy",
          antes: "She",
          quitado: "are",
          puesto: "is",
          despues: "my best #friend",
        },
        titulo: "Explicar",
        renglones: [
          "Empieza el episodio, con un diálogo.",
          "Aprende algo nuevo, paso a paso.",
          "Y domina poco a poco el lenguaje.",
        ],
      },
      {
        etiqueta: "Parte 2 de 3",
        nombre: "Parte 2 de 3: practicar. Ejemplo: roleplay",
        /* Elegido por Santiago: la actividad de docs/funcionamiento.md. */
        muestra: {
          tipo: "hueco",
          rotulo: "Roleplay",
          frases: [
            { antes: "I’m", despues: "from Mérida." },
            /* Propuesta: segundo renglón, pedido por Santiago. */
            { antes: "I", despues: "video games." },
          ],
        },
        titulo: "Practicar",
        renglones: [
          "Participan en equipo por pares.",
          "Automatizan lo que aprendieron.",
          "Y mejoran su pronunciación.",
        ],
      },
      {
        etiqueta: "Parte 3 de 3",
        nombre: "Parte 3 de 3: conectar. Ejemplo: show and tell",
        muestra: { tipo: "show", rotulo: "Show and tell", renglones: ["I’m Luis.", "I’m a gamer."] },
        titulo: "Conectar",
        renglones: [
          "Habla de lo que le gusta... anime, música, videojuegos o deportes.",
          "Y demuestra lo que ha aprendido.",
        ],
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
        cifra: "4.5 horas",
        frase: "Clases en vivo",
        lista: [
          "Habla en cada clase, sin excepción.",
          "Practica en casa, a su propio ritmo.",
          "Un proyecto al cerrar cada temporada.",
        ],
      },
      {
        titulo: "Detrás de cámaras: Familia",
        cifra: "30 min",
        frase: "No necesitas saber inglés",
        lista: [
          "Sabes qué pasa en cada semana.",
          "Mes a mes, sabes cómo avanzamos.",
          "Los ves mejorar al cerrar cada temporada.",
        ],
      },
    ],
  },

  /* 7 · La herencia (`docs/narrativa.md`). */
  herencia: {
    titulo: "Una herencia que abre puertas",
    intro: "Alguna vez escuché esta frase:",
    cita: "«Los límites de tu lenguaje son los límites de tu mundo»",
    renglones: [
      "Todos queremos dejarles algo",
      "No solamente desde lo espiritual y material",
      "Hablo de algo que nadie les puede quitar",
    ],
    remate: "Hablar inglés",
  },

  /* 8 · Plan (PRD 3.2, «Qué incluye»). */
  plan: {
    titulo: { antes: "Un solo plan, todo ", resalta: "incluido", color: 3, despues: "" },
    frase: "Clases en vivo, no videos grabados.",
    cabecera: "Plan mensual",
    precio: PRECIO,
    precioDetalle: "Al mes con IVA incluído, congelado 12 meses",
    ancla: "Menos de $30.00 MXN por hora",
    renglones: [
      { etiqueta: "Clases en vivo", valor: "18 horas al mes", incluido: false },
      { etiqueta: "Grupo", valor: "Máximo 10 estudiantes", incluido: false },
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
    bajada: "Grupos de 10 estudiantes.",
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
          "El episodio y sus actividades quedan guardados para que se ponga al día antes de la siguiente clase.",
      },
      {
        pregunta: "¿Para qué nivel es?",
        respuesta:
          "Para quien empieza desde cero, sabe lo básico o ya conversa un poco. En la prueba de nivel vemos desde dónde inicia.",
      },
      {
        pregunta: "¿Cómo me doy de baja?",
        respuesta: "Dejas de pagar cuando quieras. Sin contratos ni permanencia.",
      },
      {
        pregunta: "¿Cómo se paga?",
        respuesta:
          "Por transferencia, el día 1 de cada mes; el primer mes, en los 3 días después de apartar.",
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
    linea: "Entra para apartar o confirmar tu lugar y ver lo que sigue.",
    /* H11: destino pendiente del prompt de la sesión. Se ve. */
    boton: { texto: "Entrar", href: "#" },
  },
};
