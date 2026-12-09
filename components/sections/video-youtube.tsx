"use client";

import { useEffect, useId, useRef, useState } from "react";

type VideoYoutubeProps = {
  /** ID de YouTube. Con `null`, al tocar la miniatura se ve el aviso de error. */
  readonly youtubeId: string | null;
  /** El título del video: `title` del iframe. */
  readonly titulo: string;
  /** Texto junto al botón de reproducir («Ver tráiler · 2:00»). */
  readonly texto: string;
  /** Nombre accesible del botón de reproducir. */
  readonly etiqueta: string;
  /** Aviso de PRD 6.2 cuando el reproductor no carga. */
  readonly textoError: string;
  /** Fuerza el aviso de error (selector de estados, sólo en desarrollo). */
  readonly error?: boolean;
};

type Estado = "miniatura" | "cargando" | "listo" | "error";

/** PRD 3.1: si el reproductor no carga en 10 s, se ve el aviso de error. */
const LIMITE_MS = 10_000;

/**
 * Video de YouTube que no carga de entrada (AGENTS §11; prompts/portada.md, P8).
 *
 * Primero, la miniatura de espacio reservado en 16:9: no hay iframe ni
 * peticiones a YouTube. Al tocarla, el reproductor carga con subtítulos
 * encendidos. Si `onLoad` no llega en 10 s, vuelve la miniatura con el aviso.
 * Límite: `onLoad` confirma que cargó el reproductor, no que el video exista.
 *
 * No lee `content/`: Clase demo lo reusa con sus propios textos.
 */
export function VideoYoutube({
  youtubeId,
  titulo,
  texto,
  etiqueta,
  textoError,
  error = false,
}: VideoYoutubeProps) {
  const [estado, setEstado] = useState<Estado>(error ? "error" : "miniatura");
  const limite = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idAviso = useId();

  useEffect(() => {
    return () => {
      if (limite.current) clearTimeout(limite.current);
    };
  }, []);

  function reproducir() {
    if (limite.current) clearTimeout(limite.current);
    // H3: sin ID no hay reproductor que cargar; se ve el aviso de PRD 6.2.
    if (youtubeId === null) {
      setEstado("error");
      return;
    }
    setEstado("cargando");
    limite.current = setTimeout(() => setEstado("error"), LIMITE_MS);
  }

  function cargo() {
    if (limite.current) clearTimeout(limite.current);
    setEstado("listo");
  }

  const conReproductor = youtubeId !== null && (estado === "cargando" || estado === "listo");

  return (
    <div className="relative aspect-video overflow-clip rounded-2xl bg-card outline-3 -outline-offset-3 outline-foreground lg:rounded-4xl">
      {conReproductor ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&cc_load_policy=1&cc_lang_pref=es&rel=0`}
          title={titulo}
          onLoad={cargo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <Miniatura
          etiqueta={etiqueta}
          texto={texto}
          idAviso={estado === "error" ? idAviso : undefined}
          onReproducir={reproducir}
        />
      )}

      {estado === "error" && !conReproductor ? (
        <p
          id={idAviso}
          role="status"
          className="pointer-events-none absolute inset-x-4 top-6 mx-auto w-fit rounded-xl bg-background/80 px-4 py-2 text-center text-sm text-foreground lg:top-8 lg:text-base"
        >
          {textoError}
        </p>
      ) : null}
    </div>
  );
}

type MiniaturaProps = {
  readonly etiqueta: string;
  readonly texto: string;
  readonly idAviso: string | undefined;
  readonly onReproducir: () => void;
};

/**
 * La miniatura de la Versión C: fondo `card`, contorno blanco y, abajo a la
 * izquierda, el círculo de reproducir con su texto. Sin imagen: no hay arte
 * del tráiler todavía (H3).
 */
function Miniatura({ etiqueta, texto, idAviso, onReproducir }: MiniaturaProps) {
  const contenido = (
    <span
      aria-hidden
      className="absolute bottom-5 left-5 flex items-center gap-4 lg:bottom-7 lg:left-8"
    >
      <span className="flex size-14 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-150 group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none md:size-18 lg:size-21">
        <svg viewBox="0 0 24 24" className="ml-1 size-6 md:size-7 lg:size-8" fill="currentColor">
          <path d="M7 4.5v15l13-7.5z" />
        </svg>
      </span>
      <span className="text-base font-medium text-foreground lg:text-lg">{texto}</span>
    </span>
  );

  return (
    <button
      type="button"
      onClick={onReproducir}
      aria-label={etiqueta}
      aria-describedby={idAviso}
      className="group absolute inset-0 cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset"
    >
      {contenido}
    </button>
  );
}
