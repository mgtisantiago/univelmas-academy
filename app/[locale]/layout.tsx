import type { Metadata, Viewport } from "next";
import { Alan_Sans, Space_Grotesk } from "next/font/google";
import { locale as rootLocale } from "next/root-params";
import "../globals.css";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { cn } from "@/lib/utils";
import { getContent } from "@/content";
import { DEFAULT_LOCALE, HTML_LANG, LOCALES, isLocale } from "@/lib/i18n";
import {
  BRAND_BACKGROUND,
  SITE_NAME,
  SITE_URL,
  courseJsonLd,
  educationalOrganizationJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

/**
 * Las dos familias de PRD 3.1, autoalojadas por next/font: cero peticiones a
 * fonts.googleapis.com y cero layout shift. Sin `weight`, cada una baja como
 * fuente variable: un archivo con todos los pesos (prompts/tokens.md, P5).
 * Space Grotesk es todo el texto; Alan Sans, los títulos.
 */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const alanSans = Alan_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-alan-sans",
});

/**
 * El className del <html> no depende de props ni de la request: se calcula una
 * vez al cargar el módulo. `dark` va fija: el sitio es oscuro y no tiene modo
 * claro en v1 (prompts/tokens.md, P1).
 */
const HTML_CLASS = cn(
  "dark",
  "h-full",
  "antialiased",
  "font-sans",
  spaceGrotesk.variable,
  alanSans.variable,
);

/**
 * La metadata del layout se genera, no se declara: su descripción es copy y
 * depende del idioma de la ruta.
 */
export async function generateMetadata(): Promise<Metadata> {
  const segment = await rootLocale();
  const current = segment && isLocale(segment) ? segment : DEFAULT_LOCALE;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_NAME,
      template: `%s · ${SITE_NAME}`,
    },
    description: getContent(current).seo.siteDescription,
  };
}

/**
 * El color de la barra del navegador en móvil: el background del PRD 3.1
 * (prompts/seo.md, P6). En Next va en `viewport`, no en `metadata`, y no puede
 * leer variables CSS: por eso usa la constante (prompts/tokens.md, P8).
 */
export const viewport: Viewport = {
  themeColor: BRAND_BACKGROUND,
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/**
 * Sólo existen los idiomas de `LOCALES` (prompts/seo.md, P11). Sin esto, una
 * ruta con extensión que el proxy deja pasar (`/favicon.ico`) entraría aquí como
 * si fuera un idioma y mostraría la portada con 200.
 */
export const dynamicParams = false;

export default async function RootLayout(props: LayoutProps<"/[locale]">) {
  const segment = await rootLocale();
  const current = segment && isLocale(segment) ? segment : DEFAULT_LOCALE;
  const { ui, seo } = getContent(current);

  return (
    <html lang={HTML_LANG[current]} className={HTML_CLASS}>
      <body className="flex min-h-full flex-col">
        {/* Primer elemento enfocable de la página. */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
        >
          {ui.skipLink}
        </a>

        <SiteHeader copy={ui.menu} inicio={`/${current}`} />

        {props.children}

        <SiteFooter copy={ui.footer} marca={ui.menu.marca} />

        <script
          type="application/ld+json"
          // Datos estructurados: JSON generado por nosotros, sin entrada de usuario.
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd([
              educationalOrganizationJsonLd(seo),
              courseJsonLd(seo),
            ]),
          }}
        />
      </body>
    </html>
  );
}
