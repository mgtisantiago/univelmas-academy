import {
  ArrowRight01Icon,
  FootballIcon,
  GameController03Icon,
  InformationCircleIcon,
  LoginSquare01Icon,
  Message01Icon,
  PencilEdit02Icon,
  PlayIcon,
  Presentation01Icon,
  ReloadIcon,
  StopWatchIcon,
  Tick02Icon,
  Tv01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { Pelicula } from "@/components/sections/pelicula";
import { VideoYoutube } from "@/components/sections/video-youtube";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getContent } from "@/content";
import type {
  ConColor,
  Enlace,
  IconoMosaico,
  IconoRegla,
  Muestra,
  PortadaCopy,
  Temporada,
} from "@/content/types";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { conTotal, getLugares, type Grupo } from "@/lib/lugares";
import { SITE_NAME, absolute, languageAlternates } from "@/lib/seo";
import { cn } from "@/lib/utils";

export async function generateMetadata(
  props: PageProps<"/[locale]">,
): Promise<Metadata> {
  const { locale } = await props.params;
  const current = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const { seo } = getContent(current);

  return {
    title: { absolute: seo.home.title },
    description: seo.siteDescription,
    alternates: {
      canonical: absolute(`/${current}`),
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      locale: seo.home.ogLocale,
      url: absolute(`/${current}`),
      siteName: SITE_NAME,
      title: seo.home.socialTitle,
      description: seo.siteDescription,
    },
    // La imagen sale de `opengraph-image.tsx`; X la usa como `twitter:image`
    // cuando ésta falta (prompts/seo.md, P5).
    twitter: {
      card: "summary_large_image",
      title: seo.home.socialTitle,
      description: seo.siteDescription,
    },
  };
}

/** El contador, como variantes explícitas (prompts/portada.md, P14). */
type Contador =
  | { readonly tipo: "con-grupos"; readonly grupos: readonly Grupo[]; readonly total: number }
  | { readonly tipo: "sin-grupos" };

/**
 * La Portada: paso 1 del recorrido (PRD 2; prompts/portada.md v9).
 *
 * Replica la estructura de `design/portada-version-c.html` sin copiar su
 * código. Los 11 tramos viven aquí, de arriba abajo como se ven (P1); cada uno
 * es una función local sin exportar (P5). Lo único que corre en el navegador
 * son las pestañas de Temporadas, el acordeón y el video.
 */
export default async function Page(props: PageProps<"/[locale]">) {
  const { locale } = await props.params;
  const current = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const { portada, ui } = getContent(current);

  let lugares = await getLugares();
  let videoError = false;
  let selector: ReactNode = null;

  /*
   * Selector de estados de PRD 6.2 (P16). Sólo en desarrollo: en el build de
   * producción la condición es `false` y el bloque entero desaparece, textos
   * incluidos (AGENTS §10). Por eso sus textos viven aquí y no en `content/`.
   */
  if (process.env.NODE_ENV === "development") {
    const { estado } = await props.searchParams;
    if (estado === "cero-lugares") {
      lugares = conTotal(lugares.grupos.map((grupo) => ({ ...grupo, quedan: 0 })));
    }
    if (estado === "sin-grupos") lugares = conTotal([]);
    if (estado === "video-error") videoError = true;

    const actual = typeof estado === "string" ? estado : "con-datos";
    selector = (
      <nav
        aria-label="Selector de estados (sólo en desarrollo)"
        className="fixed right-4 bottom-4 z-50 flex flex-col gap-1 rounded-xl border border-border bg-card p-2 text-sm"
      >
        {["con-datos", "cero-lugares", "sin-grupos", "video-error"].map((opcion) => (
          <a
            key={opcion}
            href={`?estado=${opcion}`}
            aria-current={opcion === actual ? "page" : undefined}
            className="rounded-md px-3 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
          >
            {opcion}
          </a>
        ))}
      </nav>
    );
  }

  const contador: Contador =
    lugares.grupos.length > 0
      ? { tipo: "con-grupos", grupos: lugares.grupos, total: lugares.total }
      : { tipo: "sin-grupos" };

  return (
    <>
      <main id="contenido" className="flex-1">
        <Billboard copy={portada.billboard} cta={ui.menu.cta} />
        <Trailer copy={portada.trailer} error={videoError} />
        <Tiempo copy={portada.tiempo} />
        <Temporadas copy={portada.temporadas} />
        <Metodo copy={portada.metodo} />
        <Protagonistas copy={portada.protagonistas} />
        <Herencia copy={portada.herencia} />
        <Plan copy={portada.plan} />
        <Lugares copy={portada.contador} contador={contador} />
        <Preguntas copy={portada.preguntas} />
        <Cierre copy={portada.cierre} acceso={portada.acceso} />
      </main>
      {selector}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Piezas que se repiten entre tramos                                          */
/* -------------------------------------------------------------------------- */

const CONTENEDOR = "mx-auto w-full max-w-6xl px-6 md:px-8";
const H2 = "font-heading text-3xl leading-tight font-extrabold tracking-tight text-balance lg:text-5xl";
const H2_GRANDE =
  "font-heading text-4xl leading-none font-extrabold tracking-tight text-balance lg:text-6xl";
const ROTULO = "text-xs font-medium tracking-widest uppercase lg:text-sm";
const NARRATIVA = "text-lg leading-relaxed text-muted-foreground lg:text-xl";
const ENLACE_MAS =
  "mt-6 inline-flex min-h-11 items-center rounded-sm text-base font-medium text-foreground underline underline-offset-4 outline-none hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";
/** Las filas que se deslizan con el dedo en celular (P12). */
const FILA_DESLIZABLE =
  "-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto overscroll-x-contain px-6 pb-2 outline-none focus-visible:ring-2 focus-visible:ring-ring md:-mx-8 md:scroll-px-8 md:px-8";
const ELEVA =
  "transition-transform duration-150 hover:-translate-y-1 motion-reduce:transition-none";

/*
 * Clases por temporada. Escritas completas para que Tailwind las encuentre;
 * dónde van lo dice P3 (con la excepción E2).
 */
const TEXTO: Record<Temporada, string> = {
  1: "text-season-1",
  2: "text-season-2",
  3: "text-season-3",
  4: "text-season-4",
};
const FONDO: Record<Temporada, string> = {
  1: "bg-season-1",
  2: "bg-season-2",
  3: "bg-season-3",
  4: "bg-season-4",
};
/** Tinte del degradado y contorno del número de cada póster (P11). */
const POSTER: Record<Temporada, string> = {
  1: "[--poster:var(--color-season-1)] [--contorno:var(--color-season-1)]",
  2: "[--poster:var(--color-season-2)] [--contorno:var(--color-season-2)]",
  3: "[--poster:var(--color-season-3)] [--contorno:var(--color-season-3)]",
  4: "[--poster:var(--color-season-4)] [--contorno:var(--color-season-4)]",
};
const TEMPORADAS: readonly Temporada[] = [1, 2, 3, 4];

const ICONO_MOSAICO: Record<IconoMosaico, IconSvgElement> = {
  serie: Tv01Icon,
  jugar: GameController03Icon,
  deporte: FootballIcon,
  dibujar: PencilEdit02Icon,
};
const ICONO_REGLA: Record<IconoRegla, IconSvgElement> = {
  hablar: Message01Icon,
  agil: StopWatchIcon,
  ingles: Presentation01Icon,
  intentar: ReloadIcon,
};

/** `--i` escalona piezas hermanas en las animaciones (P7). */
function escalon(i: number): CSSProperties {
  return { "--i": i } as CSSProperties;
}

/**
 * Texto que rueda letra por letra en la Película (Herencia). El lector de
 * pantalla lee la frase completa; las letras sueltas quedan ocultas para él.
 * Cada palabra no se parte entre renglones.
 */
function Letras({ texto }: { readonly texto: string }) {
  let i = 0;
  return (
    <>
      <span className="sr-only">{texto}</span>
      <span aria-hidden>
        {texto.split(" ").map((palabra, p) => (
          <span key={p}>
            {p > 0 && " "}
            <span className="inline-block whitespace-nowrap perspective-normal">
              {[...palabra].map((letra) => (
                <span key={i} data-toma="letra" className="inline-block" style={escalon(i++)}>
                  {letra}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

/** Un título con su palabra en color de temporada (E2). Se lee completo. */
function Resaltado({ texto }: { readonly texto: ConColor }) {
  return (
    <>
      {texto.antes}
      <span className={TEXTO[texto.color]}>{texto.resalta}</span>
      {texto.despues}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 1 · Billboard                                                               */
/* -------------------------------------------------------------------------- */

function Billboard({ copy, cta }: { copy: PortadaCopy["billboard"]; cta: Enlace }) {
  return (
    <section
      aria-labelledby="promesa"
      className="relative isolate overflow-clip pt-16 lg:flex lg:min-h-[85svh] lg:flex-col lg:justify-center lg:pt-20"
    >
      <div aria-hidden className="fondo-billboard-luz anima-resplandor absolute inset-0 -z-20" />
      <div aria-hidden className="fondo-billboard-velo absolute inset-0 -z-10" />

      <div className={cn(CONTENEDOR, "pt-8 pb-16 md:pt-16 lg:pb-18")}>
        <div className="flex max-w-2xl flex-col gap-4">
          <p
            className="anima-escalon flex flex-wrap items-center gap-x-2.5 gap-y-2 text-base font-medium text-muted-foreground"
            style={escalon(0)}
          >
            <span className="rounded-sm border border-season-1 px-2 text-sm text-season-1 uppercase">
              {copy.enVivo}
            </span>
            <span className="rounded-sm border border-subtle-foreground px-1.5 text-xs font-bold">
              <span aria-hidden>{copy.cc.texto}</span>
              <span className="sr-only">{copy.cc.etiqueta}</span>
            </span>
            {copy.ficha.map((dato) => (
              <span key={dato} className="flex items-center gap-2.5">
                <span aria-hidden className="text-subtle-foreground">
                  ·
                </span>
                {dato}
              </span>
            ))}
          </p>

          <h1
            id="promesa"
            className="font-heading text-4xl leading-none font-extrabold tracking-tight text-balance md:text-6xl lg:text-7xl"
          >
            {copy.promesa}
          </h1>

          <p
            className="anima-escalon text-sm font-medium tracking-widest text-season-3 uppercase lg:text-base"
            style={escalon(1)}
          >
            {copy.rotulo}
          </p>

          <p
            className="anima-escalon text-lg leading-normal text-muted-foreground lg:text-xl"
            style={escalon(2)}
          >
            {copy.precioDetalle}
            <span className="block text-sm text-subtle-foreground">{copy.sinContratos}</span>
          </p>

          <div className="anima-escalon mt-1.5 flex flex-col gap-3 sm:flex-row" style={escalon(3)}>
            {/* E1: la acción principal va en blanco. */}
            <Link
              href={cta.href}
              className={cn(buttonVariants(), "h-14 w-full gap-2.5 rounded-md bg-foreground px-6 text-base font-bold text-background hover:bg-foreground/90 sm:w-auto [&_svg:not([class*='size-'])]:size-5",
              )}
            >
              <HugeiconsIcon icon={PlayIcon} strokeWidth={2} aria-hidden />
              {cta.texto}
            </Link>
            <a
              href={copy.masInfo.href}
              className={cn(buttonVariants(), "h-14 w-full gap-2.5 rounded-md border-foreground bg-card px-6 text-base font-medium text-foreground hover:bg-muted sm:w-auto [&_svg:not([class*='size-'])]:size-5",
              )}
            >
              <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} aria-hidden />
              {copy.masInfo.texto}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2 · Tráiler                                                                 */
/* -------------------------------------------------------------------------- */

function Trailer({ copy, error }: { copy: PortadaCopy["trailer"]; error: boolean }) {
  return (
    <section aria-labelledby="trailer" className="py-16 text-center lg:pt-28 lg:pb-24">
      <div className={CONTENEDOR}>
        <p className={cn(ROTULO, "text-subtle-foreground")}>{copy.rotulo}</p>
        <h2 id="trailer" className={cn(H2, "mt-3")}>
          <Resaltado texto={copy.titulo} />
        </h2>
        <p className={cn(NARRATIVA, "mx-auto mt-4 max-w-5xl")}>
          {copy.texto.map((renglon) => (
            <span key={renglon} className="md:block">
              {renglon}{" "}
            </span>
          ))}
        </p>
        <div className="anima-entra mt-10 text-left">
          <VideoYoutube
            youtubeId={copy.youtubeId}
            titulo={copy.nombreVideo}
            texto={copy.boton}
            etiqueta={copy.etiqueta}
            textoError={copy.error}
            error={error}
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3 · ¿A dónde se va su tiempo? (P9)                                          */
/* -------------------------------------------------------------------------- */

function Tiempo({ copy }: { copy: PortadaCopy["tiempo"] }) {
  return (
    <section aria-labelledby="tiempo" className="py-16 lg:pt-10 lg:pb-20">
      <div className={CONTENEDOR}>
        <div className="mb-9 flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-14">
          <h2 id="tiempo" className={cn(H2_GRANDE, "lg:flex-1")}>
            {copy.titulo}
          </h2>
          <p className={cn(NARRATIVA, "lg:flex-1")}>
            {copy.bueno.map((renglon) => (
              <span key={renglon} className="block">
                {renglon}
              </span>
            ))}
          </p>
        </div>

        <div className="mb-3.5 flex items-baseline justify-between gap-4">
          <p className="font-heading text-xl font-extrabold">{copy.fila}</p>
          <p className="text-sm text-subtle-foreground">{copy.filaAparte}</p>
        </div>

        <ul
          aria-label={copy.filaAparte}
          tabIndex={0}
          className={cn(
            FILA_DESLIZABLE,
            "lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0",
          )}
        >
          {copy.mosaicos.map((mosaico, i) => (
            <li
              key={mosaico.texto}
              className="anima-entra w-3/5 shrink-0 snap-start md:w-3/10 lg:w-auto"
              style={escalon(i)}
            >
              <div className={cn("overflow-clip rounded-xl bg-card", ELEVA)}>
                <div
                  className={cn("flex aspect-video items-center justify-center", FONDO[mosaico.color])}
                >
                  <HugeiconsIcon
                    icon={ICONO_MOSAICO[mosaico.icono]}
                    strokeWidth={1.6}
                    className="size-11 text-background"
                    aria-hidden
                  />
                </div>
                {/* La barra es ilustración, no dato: sin número (P8). */}
                <div aria-hidden className="h-1 bg-input">
                  <span
                    className="anima-llena block h-full bg-foreground"
                    style={{ ...escalon(i), width: `${mosaico.avance}%` }}
                  />
                </div>
                <p className="px-3.5 py-3 text-sm font-medium lg:text-base">{mosaico.texto}</p>
              </div>
            </li>
          ))}
          <li
            className="anima-entra w-3/5 shrink-0 snap-start md:w-3/10 lg:w-auto"
            style={escalon(copy.mosaicos.length)}
          >
            <div className="overflow-clip rounded-xl border-2 border-dashed border-input">
              <div aria-hidden className="flex aspect-video items-center justify-center">
                <span className="font-heading text-4xl font-extrabold text-input">?</span>
              </div>
              <div aria-hidden className="h-1 bg-input" />
              <p className="px-3.5 py-3 text-sm font-medium text-subtle-foreground lg:text-base">
                {copy.vacio}
              </p>
            </div>
          </li>
        </ul>

        <div className="anima-funde mt-12 border-l-4 border-foreground py-1 pl-6">
          <p className="text-xl leading-snug font-medium lg:text-3xl">
            {copy.frase[0]}
            <span className="block text-subtle-foreground">{copy.frase[1]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4 · Temporadas (P10)                                                        */
/* -------------------------------------------------------------------------- */

function Temporadas({ copy }: { copy: PortadaCopy["temporadas"] }) {
  return (
    <section id="temporadas" aria-labelledby="temporadas-titulo" className="bg-card py-16 lg:py-24">
      <div className={CONTENEDOR}>
        <h2 id="temporadas-titulo" className={H2}>
          {copy.titulo}
        </h2>
        <p className="mt-3 mb-9 text-lg text-muted-foreground lg:text-xl">{copy.entrada}</p>

        <Tabs defaultValue="t1" className="gap-5 md:grid md:grid-cols-5">
          <TabsList
            className={cn(
              FILA_DESLIZABLE,
              "w-auto items-stretch justify-start gap-2 rounded-none bg-transparent py-0 group-data-horizontal/tabs:h-auto md:col-span-2 md:mx-0 md:flex-col md:overflow-visible md:px-0 md:pb-0",
            )}
          >
            {copy.lista.map((temporada, i) => {
              const n = TEMPORADAS[i];
              return (
                <TabsTrigger
                  key={temporada.codigo}
                  value={`t${n}`}
                  className="group/tab anima-entra h-auto w-56 flex-none shrink-0 snap-start items-center justify-start gap-4 rounded-xl border-transparent bg-background/55 px-5 py-4 text-left whitespace-normal text-foreground hover:bg-background/80 data-active:bg-foreground data-active:text-background md:w-full dark:text-foreground dark:data-active:border-transparent dark:data-active:bg-foreground dark:data-active:text-background data-active:hover:bg-foreground data-active:hover:text-background dark:data-active:hover:text-background"
                  style={escalon(i)}
                >
                  <span
                    className={cn(
                      "w-11 shrink-0 font-heading text-2xl font-extrabold lg:w-14 lg:text-3xl",
                      TEXTO[n],
                    )}
                  >
                    {temporada.codigo}
                  </span>
                  <span className="flex-1">
                    <span lang="en" className="block font-heading text-lg font-bold lg:text-xl">
                      {temporada.nombre}
                    </span>
                    <span className="mt-1 hidden text-sm text-subtle-foreground group-data-active/tab:text-background md:block">
                      {temporada.antojo}
                    </span>
                  </span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    strokeWidth={2.4}
                    aria-hidden
                    className="hidden size-4.5 shrink-0 group-data-active/tab:md:block"
                  />
                </TabsTrigger>
              );
            })}
          </TabsList>

          {copy.lista.map((temporada, i) => {
            const n = TEMPORADAS[i];
            return (
              <TabsContent
                key={temporada.codigo}
                value={`t${n}`}
                className="flex animate-in flex-col overflow-clip rounded-2xl bg-background text-base duration-300 fade-in focus-visible:ring-2 focus-visible:ring-ring motion-reduce:animate-none md:col-span-3"
              >
                <div
                  className={cn(
                    "relative flex min-h-72 flex-1 flex-col justify-end overflow-clip p-7 text-background",
                    FONDO[n],
                  )}
                >
                  {/* La opacidad fija (30 %) va en la caja y la animación en la
                      imagen: en el mismo elemento, algunos navegadores dejaban
                      el motivo invisible al cambiar de pestaña. */}
                  <span aria-hidden className="absolute -top-10 -right-2.5 size-72 opacity-30 lg:size-80">
                    <Image
                      src={temporada.motivo}
                      alt=""
                      width={400}
                      height={400}
                      unoptimized
                      className="size-full animate-in duration-300 fade-in slide-in-from-bottom-4 motion-reduce:animate-none"
                    />
                  </span>
                  <p className="relative text-xs font-bold tracking-widest uppercase">
                    {temporada.rotulo}
                  </p>
                  <h3
                    lang="en"
                    className="relative mt-2 font-heading text-5xl leading-none font-extrabold tracking-tight lg:text-7xl"
                  >
                    {temporada.nombre}
                  </h3>
                </div>
                <dl className="grid gap-5 px-7 py-6 sm:grid-cols-2">
                  <div>
                    <dt className={cn(ROTULO, "text-subtle-foreground")}>{copy.lograEtiqueta}</dt>
                    <dd className="mt-1.5 text-base lg:text-lg">{temporada.logra}</dd>
                  </div>
                  <div>
                    <dt className={cn(ROTULO, "text-subtle-foreground")}>
                      {copy.proyectoEtiqueta}
                    </dt>
                    <dd className="mt-1.5 text-base lg:text-lg">{temporada.proyecto}</dd>
                  </div>
                </dl>
              </TabsContent>
            );
          })}
        </Tabs>

        <a href={copy.conoceMas.href} className={ENLACE_MAS}>
          {copy.conoceMas.texto}
        </a>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5 · Método (P11)                                                            */
/* -------------------------------------------------------------------------- */

function Metodo({ copy }: { copy: PortadaCopy["metodo"] }) {
  return (
    <section id="metodo" aria-labelledby="metodo-titulo" className="py-16 lg:pt-18 lg:pb-24">
      <div className={CONTENEDOR}>
        <h2 id="metodo-titulo" className={cn(H2_GRANDE, "max-w-3xl")}>
          <Resaltado texto={copy.titulo} />
        </h2>
        <p className={cn(NARRATIVA, "mt-5")}>{copy.entrada}</p>

        <ol
          aria-label={copy.partesEtiqueta}
          tabIndex={0}
          className={cn(
            FILA_DESLIZABLE,
            "mt-10 gap-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:mt-12",
          )}
        >
          {copy.partes.map((parte, i) => {
            const n = TEMPORADAS[i];
            return (
              <li
                key={parte.etiqueta}
                className="anima-entra w-3/4 shrink-0 snap-start md:w-auto"
                style={escalon(i)}
              >
                <article
                  aria-label={parte.nombre}
                  className={cn(
                    "fondo-poster flex aspect-3/4 flex-col justify-between overflow-clip rounded-xl border border-border p-4",
                    POSTER[n],
                    ELEVA,
                  )}
                >
                  <span
                    className={cn(
                      "self-start rounded-sm px-2 py-1 text-xs font-bold tracking-widest text-background uppercase",
                      FONDO[n],
                    )}
                  >
                    {parte.etiqueta}
                  </span>
                  <span
                    aria-hidden
                    className="numero-contorno anima-numero -mr-8 font-heading text-9xl leading-none font-extrabold tracking-tighter lg:text-cartel"
                  >
                    {i + 1}
                  </span>
                  <MuestraClase muestra={parte.muestra} />
                </article>
                <h3 className="mt-5 font-heading text-2xl font-extrabold tracking-tight lg:mt-6 lg:text-3xl">
                  {parte.titulo}
                </h3>
                <p className="mt-2 text-base text-subtle-foreground lg:mt-3 lg:text-lg">
                  {/* Celular: párrafo corrido. Desde md: un renglón por frase. */}
                  {parte.renglones.map((renglon) => (
                    <span key={renglon} className="md:block">
                      {renglon}{" "}
                    </span>
                  ))}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-4 bg-card px-7 py-5 sm:flex-row sm:flex-wrap sm:items-center">
          <span
            aria-hidden
            className="self-start rounded-sm border-2 border-foreground px-2.5 py-1 text-sm font-bold tracking-widest uppercase sm:self-center"
          >
            {copy.reglas.rotulo}
          </span>
          <div>
            <h3 className="font-heading text-xl font-extrabold tracking-tight lg:text-2xl">
              {copy.reglas.titulo}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground lg:text-base">{copy.reglas.intro}</p>
          </div>
        </div>

        <ul className="grid gap-4 py-6 md:grid-cols-2 lg:grid-cols-4">
          {copy.reglas.lista.map((regla, i) => (
            <li
              key={regla.texto}
              className="anima-entra flex flex-col gap-3.5 rounded-2xl bg-card p-6"
              style={escalon(i)}
            >
              <HugeiconsIcon
                icon={ICONO_REGLA[regla.icono]}
                strokeWidth={1.8}
                className="size-7.5"
                aria-hidden
              />
              <p className="text-base leading-snug lg:text-lg">{regla.texto}</p>
            </li>
          ))}
        </ul>

        <a href={copy.conoceMas.href} className={cn(ENLACE_MAS, "mt-0")}>
          {copy.conoceMas.texto}
        </a>
      </div>
    </section>
  );
}

/**
 * La muestra real de cada parte del episodio, en inglés (P11). Las tres tienen
 * la misma estructura (rótulo y ejemplo) y el mismo alto mínimo, para que el
 * número del póster quede a la misma altura en las tres.
 */
function MuestraClase({ muestra }: { readonly muestra: Muestra }) {
  /* `relative`: el texto `sr-only` del hueco queda dentro del carrusel. Sin
     esto se ubicaba contra la página y la hacía más ancha que el celular. */
  return (
    <div lang="en" className="relative min-h-28 rounded-lg bg-card p-3">
      <p className="text-xs tracking-widest text-subtle-foreground uppercase">{muestra.rotulo}</p>
      <div className="mt-1">
        <EjemploClase muestra={muestra} />
      </div>
    </div>
  );
}

function EjemploClase({ muestra }: { readonly muestra: Muestra }) {
  if (muestra.tipo === "post") {
    return (
      <div className="text-sm">
        <p className="mb-1 flex items-center gap-1.5">
          <b>{muestra.nombre}</b>
          <span>{muestra.usuario}</span>
        </p>
        <p>
          {muestra.antes}{" "}
          <del className="tachado anima-tacha text-subtle-foreground">{muestra.quitado}</del>{" "}
          <ins className="anima-aparece">{muestra.puesto}</ins> {muestra.despues}
        </p>
      </div>
    );
  }

  if (muestra.tipo === "hueco") {
    return (
      /* Bajo 360 px, `text-sm`: así cada frase cabe en su renglón. */
      <p className="text-sm font-medium xs:text-base">
        {muestra.frases.map((frase) => (
          <span key={frase.antes + frase.despues} className="block whitespace-nowrap">
            {frase.antes}{" "}
            <span
              aria-hidden
              className="inline-block w-6 border-b-2 border-dashed border-subtle-foreground"
            />
            <span className="sr-only">___</span> {frase.despues}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p className="text-base font-medium">
      {muestra.renglones.map((renglon) => (
        <span key={renglon} className="block">
          {renglon}
        </span>
      ))}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* 6 · Los protagonistas                                                       */
/* -------------------------------------------------------------------------- */

function Protagonistas({ copy }: { copy: PortadaCopy["protagonistas"] }) {
  return (
    <section aria-labelledby="protagonistas" className="py-16 lg:py-28">
      <div className={CONTENEDOR}>
        <h2 id="protagonistas" className={cn(H2_GRANDE, "text-center")}>
          {copy.titulo}
        </h2>
        <div className="mt-12 flex flex-col gap-4">
          {copy.filas.map((fila, i) => (
            <div
              key={fila.titulo}
              className={cn(
                i === 0 ? "anima-entra-izq" : "anima-entra-der",
                "flex flex-col gap-6 rounded-3xl bg-card p-6 md:flex-row md:items-center md:gap-10 lg:rounded-[3rem] lg:px-12 lg:py-9",
              )}
            >
              <div className="md:flex-1">
                <h3 className="font-heading text-xl font-extrabold">{fila.titulo}</h3>
                <p className="mt-2 font-heading text-6xl leading-none font-extrabold lg:text-7xl">
                  {fila.cifra}
                </p>
                <p className="mt-1.5 text-lg text-muted-foreground">{fila.frase}</p>
              </div>
              <ul className="flex flex-col gap-3 text-base md:flex-1 lg:text-lg">
                {fila.lista.map((renglon) => (
                  <li key={renglon} className="flex gap-2.5">
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      strokeWidth={2}
                      className="mt-0.5 size-5 shrink-0"
                      aria-hidden
                    />
                    {renglon}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 7 · La herencia                                                             */
/* -------------------------------------------------------------------------- */

function Herencia({ copy }: { copy: PortadaCopy["herencia"] }) {
  return (
    <Pelicula aria-labelledby="herencia" className="fondo-herencia py-16 lg:py-32">
      <div className={cn(CONTENEDOR, "flex flex-col items-center gap-6 text-center")}>
        <h2 id="herencia" className="font-heading text-2xl font-extrabold tracking-tight lg:text-3xl">
          <Letras texto={copy.titulo} />
        </h2>
        <p data-toma="intro" className={NARRATIVA}>
          {copy.intro}
        </p>
        <blockquote
          data-toma="cita"
          className="max-w-4xl font-heading text-3xl leading-tight font-medium tracking-tight text-balance lg:text-5xl"
        >
          <p>{copy.cita}</p>
        </blockquote>
        <div aria-hidden className="my-3 flex gap-2">
          {TEMPORADAS.map((n) => (
            <span
              key={n}
              data-toma="barra"
              className={cn("h-2 w-10 origin-left rounded-full lg:w-14", FONDO[n])}
              style={escalon(n - 1)}
            />
          ))}
        </div>
        <p className={NARRATIVA}>
          {copy.renglones.map((renglon, i) => (
            <span key={renglon} data-toma="renglon" className="block" style={escalon(i)}>
              {renglon}
            </span>
          ))}
        </p>
        <p
          data-toma="remate"
          className="mt-2 font-heading text-4xl leading-none font-extrabold sm:text-5xl lg:text-8xl"
        >
          {/* El resaltador es una copia invertida encima que se descubre de
              izquierda a derecha: cada letra cambia de color justo cuando el
              trazo la alcanza. */}
          <span className="relative inline-block px-3 py-2 lg:px-6 lg:py-3">
            {copy.remate}
            <span
              aria-hidden
              data-toma="resaltador"
              className="absolute inset-0 rounded-xl bg-foreground px-3 py-2 text-background lg:rounded-2xl lg:px-6 lg:py-3"
            >
              {copy.remate}
            </span>
          </span>
        </p>
      </div>
    </Pelicula>
  );
}

/* -------------------------------------------------------------------------- */
/* 8 · Plan                                                                    */
/* -------------------------------------------------------------------------- */

function Plan({ copy }: { copy: PortadaCopy["plan"] }) {
  return (
    <section id="precio" aria-labelledby="plan" className="py-16 lg:pt-18 lg:pb-24">
      <div className={cn(CONTENEDOR, "flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14")}>
        <div className="lg:flex-1">
          <h2 id="plan" className={H2}>
            <Resaltado texto={copy.titulo} />
          </h2>
          <p className={cn(NARRATIVA, "mt-4")}>{copy.frase}</p>
        </div>

        <div className="anima-entra w-full max-w-lg overflow-clip rounded-2xl border border-foreground bg-card lg:mx-auto">
          <div className="fondo-plan px-7 pt-7 pb-6">
            <p className="font-heading text-xl font-extrabold">{copy.cabecera}</p>
            <p className="mt-3.5 font-heading text-4xl font-extrabold lg:text-5xl">{copy.precio}</p>
            <p className="text-base text-muted-foreground">{copy.precioDetalle}</p>
            <span className="mt-3 inline-block rounded-full border border-season-3 px-3 py-1 text-sm text-season-3">
              {copy.ancla}
            </span>
          </div>
          <div className="px-7 pt-2 pb-6">
            <dl>
              {copy.renglones.map((renglon, i) => (
                <div
                  key={renglon.etiqueta}
                  className="anima-entra flex justify-between gap-4 border-b border-border py-3.5"
                  style={escalon(i)}
                >
                  <dt className="text-base text-subtle-foreground">{renglon.etiqueta}</dt>
                  <dd className="flex items-center gap-1.5 text-right text-lg font-bold">
                    {renglon.incluido ? (
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        strokeWidth={2.4}
                        className="size-4.5 shrink-0"
                        aria-hidden
                      />
                    ) : null}
                    {renglon.valor}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-subtle-foreground">{copy.pie}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 9 · Contador (P14)                                                          */
/* -------------------------------------------------------------------------- */

function Lugares({ copy, contador }: { copy: PortadaCopy["contador"]; contador: Contador }) {
  if (contador.tipo === "sin-grupos") {
    return (
      <section aria-labelledby="lugares" className="py-16 lg:py-24">
        <div className={CONTENEDOR}>
          <h2 id="lugares" className={H2}>
            {copy.sinGruposTitulo}
          </h2>
          <Alert
            role="status"
            className="mt-8 rounded-2xl border-warning bg-transparent px-6 py-4 text-base text-warning lg:text-lg"
          >
            {copy.sinGrupos}
          </Alert>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="lugares" className="py-16 lg:py-24">
      <div className={CONTENEDOR}>
        <div className="mb-9 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={cn(ROTULO, "text-muted-foreground")}>{copy.rotulo}</p>
            <h2
              id="lugares"
              className="mt-2 font-heading text-4xl leading-none font-extrabold tracking-tight lg:text-6xl"
            >
              {copy.total(contador.total)}
            </h2>
            <p className="mt-2.5 text-lg text-muted-foreground">{copy.bajada}</p>
          </div>
          <div aria-hidden className="flex gap-4.5 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Asiento libre={false} chico />
              {copy.ocupado}
            </span>
            <span className="flex items-center gap-2">
              <Asiento libre chico />
              {copy.libre}
            </span>
          </div>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {contador.grupos.map((grupo) => (
            // Subgrid: encabezado, sala y «Quedan» comparten filas entre tarjetas, así los asientos quedan a la misma altura.
            <li
              key={grupo.id}
              className="anima-funde flex flex-col gap-4.5 rounded-2xl bg-card p-6 md:row-span-3 md:grid md:grid-rows-subgrid"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-xl font-extrabold">{grupo.nombre}</h3>
                    <p className="text-sm">{grupo.dias}</p>
                  </div>
                  <span className="rounded-sm border border-foreground px-2.5 py-1.5 text-sm font-bold whitespace-nowrap">
                    {grupo.horario}
                  </span>
                </div>
                {/* El día con otra hora: a todo lo ancho, para que quepa en un renglón. */}
                {grupo.nota && <p className="mt-1 text-sm text-muted-foreground">{grupo.nota}</p>}
              </div>

              <div aria-hidden>
                <svg
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  className="h-3.5 w-full px-4.5 text-subtle-foreground"
                >
                  <path
                    d="M1 9 Q50 -7 99 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <p className="mb-3 text-center text-xs tracking-widest text-muted-foreground uppercase">
                  {copy.pantalla}
                </p>
                {/* Sala premium: los asientos crecen con la tarjeta y ocupan todo el ancho. */}
                <div className="grid grid-cols-5 gap-x-3 gap-y-4 sm:gap-y-5 lg:gap-x-4">
                  {/* Primero los ocupados y al final los libres (P14). */}
                  {Array.from({ length: grupo.cupo }, (_, asiento) => (
                    <Asiento key={asiento} libre={asiento >= grupo.cupo - grupo.quedan} />
                  ))}
                </div>
              </div>

              <p className="text-center text-base font-bold lg:text-lg">
                {copy.quedanDe(grupo.quedan, grupo.cupo)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Un asiento: sólo neutros (criterio 5). */
function Asiento({ libre, chico = false }: { readonly libre: boolean; readonly chico?: boolean }) {
  return (
    <span
      className={cn(
        "block",
        chico ? "h-4.5 w-5 rounded-t-md rounded-b-sm" : "aspect-6/5 w-full rounded-t-xl rounded-b-md sm:aspect-3/2",
        libre ? "border-2 border-foreground" : "bg-seat-taken",
      )}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 10 · Preguntas frecuentes                                                   */
/* -------------------------------------------------------------------------- */

function Preguntas({ copy }: { copy: PortadaCopy["preguntas"] }) {
  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="bg-card py-16 lg:py-24">
      <div className={CONTENEDOR}>
        <h2 id="preguntas-titulo" className={H2}>
          {copy.titulo}
        </h2>
        {/* E8: la primera empieza abierta, como el diseño. */}
        <Accordion
          multiple
          defaultValue={[copy.lista[0]?.pregunta]}
          className="mt-9 overflow-visible rounded-none border-0 border-t border-border"
        >
          {copy.lista.map((item) => (
            <AccordionItem
              key={item.pregunta}
              value={item.pregunta}
              className="border-b border-border data-open:bg-transparent"
            >
              <AccordionTrigger className="items-center gap-4 rounded-sm px-0 py-6 text-xl font-medium hover:no-underline focus-visible:ring-2 focus-visible:ring-ring lg:text-2xl **:data-[slot=accordion-trigger-icon]:hidden">
                {item.pregunta}
                <span aria-hidden className="ml-auto text-2xl leading-none font-normal">
                  <span className="group-aria-expanded/accordion-trigger:hidden">+</span>
                  <span className="hidden group-aria-expanded/accordion-trigger:inline">−</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="-mx-2 pb-6 text-base text-muted-foreground lg:text-lg">
                <p>{item.respuesta}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 11 · Cierre y acceso                                                        */
/* -------------------------------------------------------------------------- */

function Cierre({
  copy,
  acceso,
}: {
  copy: PortadaCopy["cierre"];
  acceso: PortadaCopy["acceso"];
}) {
  return (
    <section aria-labelledby="cierre">
      <div
        className={cn(
          CONTENEDOR,
          "flex flex-col items-center gap-16 pt-24 pb-16 text-center lg:gap-20 lg:pt-36 lg:pb-24",
        )}
      >
        <h2 id="cierre" className={cn(H2_GRANDE, "max-w-4xl")}>
          <Resaltado texto={copy.frase} />
        </h2>

        <section
          aria-labelledby="acceso"
          className="flex flex-col gap-6 self-stretch rounded-3xl border border-border bg-card p-6 text-left sm:flex-row sm:items-center sm:justify-between lg:px-9 lg:py-8"
        >
          <div>
            <h2 id="acceso" className="font-heading text-2xl font-extrabold tracking-tight lg:text-3xl">
              {acceso.titulo}
            </h2>
            <p className="mt-1.5 text-base text-muted-foreground lg:text-lg">{acceso.linea}</p>
          </div>
          <a
            href={acceso.boton.href}
            className={cn(buttonVariants(), "h-14 w-full gap-2.5 rounded-md border-foreground bg-card px-6 text-base font-medium text-foreground hover:bg-muted sm:w-auto [&_svg:not([class*='size-'])]:size-5",
              )}
          >
            <HugeiconsIcon icon={LoginSquare01Icon} strokeWidth={2} aria-hidden />
            {acceso.boton.texto}
          </a>
        </section>
      </div>

      {/* La firma, el final: la franja se llena, un color tras otro (P7). */}
      <div aria-hidden className="grid h-6 grid-cols-4">
        {TEMPORADAS.map((n) => (
          <span key={n} className={cn("anima-llena", FONDO[n])} style={escalon(n - 1)} />
        ))}
      </div>
    </section>
  );
}
