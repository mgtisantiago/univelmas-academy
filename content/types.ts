/**
 * La forma del contenido del sitio, declarada una sola vez.
 *
 * Con este archivo, un idioma incompleto no compila y `npm run typecheck` dice
 * qué campo falta, por nombre. Cada pantalla del recorrido suma aquí su pieza
 * cuando se construye (AGENTS §8).
 */

/** Un enlace con su destino. `href: "#"` mientras su destino no existe (decisión 28). */
export type Enlace = { readonly texto: string; readonly href: string };

/** Renglones de narrativa: uno por línea. */
export type Renglones = readonly string[];

/** Temporada 1 a 4: decide el color de temporada de una pieza. */
export type Temporada = 1 | 2 | 3 | 4;

/**
 * Un título con una palabra en color de temporada (prompts/portada.md, E2).
 * La palabra sigue siendo texto del título: se lee completo.
 */
export type ConColor = {
  readonly antes: string;
  readonly resalta: string;
  readonly color: Temporada;
  readonly despues: string;
};

/**
 * Muestra real de la clase, dentro de cada póster del método (P11). Las tres
 * llevan el mismo rótulo arriba (en inglés, el nombre de la actividad) para
 * que tengan la misma estructura.
 */
export type Muestra = { readonly rotulo: string } & (
  | {
      readonly tipo: "post";
      readonly nombre: string;
      readonly usuario: string;
      readonly antes: string;
      readonly quitado: string;
      readonly puesto: string;
      readonly despues: string;
    }
  | {
      readonly tipo: "hueco";
      /** Cada frase va en un renglón, con un hueco entre `antes` y `despues`. */
      readonly frases: readonly { readonly antes: string; readonly despues: string }[];
    }
  | { readonly tipo: "show"; readonly renglones: Renglones }
);

/** Íconos de la Portada. El nombre del ícono real vive en la página. */
export type IconoMosaico = "serie" | "jugar" | "deporte" | "dibujar";
export type IconoRegla = "hablar" | "agil" | "ingles" | "intentar";

export type TemporadaCopy = {
  readonly codigo: string;
  /** En inglés: va con `lang="en"`. */
  readonly nombre: string;
  readonly logra: string;
  readonly proyecto: string;
  /** Sólo escritorio, en la pestaña: de qué se trata, para antojar. */
  readonly antojo: string;
  readonly rotulo: string;
  readonly motivo: string;
};

export type Protagonista = {
  readonly titulo: string;
  readonly cifra: string;
  readonly frase: string;
  readonly lista: Renglones;
};

/** La Portada, tramo por tramo (prompts/portada.md, P8). */
export type PortadaCopy = {
  readonly billboard: {
    readonly rotulo: string;
    readonly promesa: string;
    readonly enVivo: string;
    readonly ficha: Renglones;
    readonly cc: { readonly texto: string; readonly etiqueta: string };
    readonly precioDetalle: string;
    readonly sinContratos: string;
    readonly masInfo: Enlace;
  };
  readonly trailer: {
    readonly rotulo: string;
    readonly titulo: ConColor;
    readonly texto: Renglones;
    readonly boton: string;
    /** ID de YouTube; `null` mientras no exista el video (H3). */
    readonly youtubeId: string | null;
    readonly nombreVideo: string;
    readonly etiqueta: string;
    readonly error: string;
  };
  readonly tiempo: {
    readonly titulo: string;
    readonly bueno: Renglones;
    readonly fila: string;
    readonly filaAparte: string;
    readonly mosaicos: readonly {
      readonly texto: string;
      /** Ancho de la barra, en %. Es ilustración, no dato. */
      readonly avance: number;
      readonly color: Temporada;
      readonly icono: IconoMosaico;
    }[];
    readonly vacio: string;
    readonly frase: readonly [string, string];
  };
  readonly temporadas: {
    readonly titulo: string;
    readonly entrada: string;
    readonly lista: readonly TemporadaCopy[];
    readonly lograEtiqueta: string;
    readonly proyectoEtiqueta: string;
    readonly conoceMas: Enlace;
  };
  readonly metodo: {
    readonly titulo: ConColor;
    readonly entrada: string;
    /** Nombre accesible de la fila de pósters. */
    readonly partesEtiqueta: string;
    readonly partes: readonly {
      readonly etiqueta: string;
      /** Nombre accesible del póster: el número gigante es decorativo. */
      readonly nombre: string;
      readonly muestra: Muestra;
      /** Debajo del póster: qué pasa en esa parte. */
      readonly titulo: string;
      readonly renglones: Renglones;
    }[];
    readonly reglas: {
      readonly rotulo: string;
      readonly titulo: string;
      readonly intro: string;
      readonly lista: readonly { readonly texto: string; readonly icono: IconoRegla }[];
    };
    readonly conoceMas: Enlace;
  };
  readonly protagonistas: {
    readonly titulo: string;
    readonly filas: readonly [Protagonista, Protagonista];
  };
  readonly herencia: {
    readonly titulo: string;
    readonly intro: string;
    readonly cita: string;
    readonly renglones: Renglones;
    readonly remate: string;
  };
  readonly plan: {
    readonly titulo: ConColor;
    readonly frase: string;
    readonly cabecera: string;
    readonly precio: string;
    readonly precioDetalle: string;
    readonly ancla: string;
    readonly renglones: readonly {
      readonly etiqueta: string;
      readonly valor: string;
      readonly incluido: boolean;
    }[];
    readonly pie: string;
  };
  readonly contador: {
    readonly rotulo: string;
    readonly total: (quedan: number) => string;
    readonly bajada: string;
    readonly ocupado: string;
    readonly libre: string;
    readonly pantalla: string;
    readonly quedanDe: (quedan: number, cupo: number) => string;
    readonly sinGruposTitulo: string;
    readonly sinGrupos: string;
  };
  readonly preguntas: {
    readonly titulo: string;
    readonly lista: readonly { readonly pregunta: string; readonly respuesta: string }[];
  };
  readonly cierre: { readonly frase: ConColor };
  readonly acceso: {
    readonly titulo: string;
    readonly linea: string;
    readonly boton: Enlace;
  };
};

export type UiCopy = {
  readonly skipLink: string;
  readonly error: { readonly title: string; readonly body: string; readonly retry: string };
  readonly notFound: {
    readonly eyebrow: string;
    readonly title: string;
    readonly body: string;
    readonly cta: string;
  };
  /** Menú del sitio (prompts/portada.md, P2 y P8). */
  readonly menu: {
    readonly navegacion: string;
    readonly inicio: string;
    /** La marca en texto: «univel» + «Academy»; el + es SVG. */
    readonly marca: { readonly antes: string; readonly despues: string };
    readonly portada: Enlace;
    readonly secciones: readonly Enlace[];
    readonly entrar: Enlace;
    readonly cta: Enlace;
    /** El texto del botón principal en celular angosto (menos de 360 px). */
    readonly ctaCorto: string;
    readonly abrir: string;
    readonly cerrar: string;
    readonly titulo: string;
  };
  /** Pie del sitio (prompts/portada.md, P17). */
  readonly footer: {
    readonly navegacion: string;
    readonly sobre: { readonly titulo: string; readonly texto: string };
    readonly redes: readonly {
      readonly red: "facebook" | "instagram" | "youtube";
      readonly etiqueta: string;
      readonly href: string;
    }[];
    readonly enlaces: readonly Enlace[];
    readonly marca: string;
  };
};

export type SeoCopy = {
  /** Descripción por defecto del sitio, para las rutas sin una propia. */
  readonly siteDescription: string;
  readonly home: {
    /** Título absoluto: no pasa por la plantilla del layout. */
    readonly title: string;
    /** El de compartir, sin la marca: la tarjeta ya la muestra aparte. */
    readonly socialTitle: string;
    readonly ogLocale: string;
  };
  readonly organization: { readonly description: string };
  readonly course: {
    readonly name: string;
    readonly description: string;
    /** Categoría de la oferta en el JSON-LD. */
    readonly priceCategory: string;
  };
  /** Imagen para compartir (prompts/seo.md, P5). */
  readonly share: { readonly imageAlt: string };
};

export type SiteContent = {
  readonly portada: PortadaCopy;
  readonly ui: UiCopy;
  readonly seo: SeoCopy;
};
