# Prompt · SEO y retiro del proyecto anterior

| Campo | Valor |
| --- | --- |
| Versión | 5 |
| Sale del PRD | PRD-Ejecutable v3 (1 dic 2026): bloques 1, 2, 3.1, 3.2, 3.3 y 4 |
| Entrada de diseño | `public/logo.svg` (SVG, 2 dic 2026), entregado por Santiago desde el UI kit. Nivel **B** de AGENTS §4: activo portable, se usa verbatim. Ningún otro nivel aplica |
| Qué cambió desde la v4 | Llegó el logo y se cierra H1. La v4 ya se ejecutó: el 2 dic 2026 `build`, `typecheck` y `lint` pasan. La v5 sólo suma lo que el logo habilita: el logo en el JSON-LD (P4), la imagen para compartir (P5), el ícono de la pestaña (P13) y el ícono de pantalla de inicio en iPhone (P14). Cambian los criterios 10 y 11 y se agregan del 19 al 22 |
| Qué cambió desde la v3 | P12 y el criterio 18 se corrigen tras verificar la v3: con el root layout dentro de `[locale]`, Next no pinta el 404 propio en el HTML del servidor. Santiago eligió quedarse con la ruta comodín (opción A) en lugar de `global-not-found.js` (opción B, experimental). El código de la v3 no cambia |
| Qué cambió desde la v2 | La v2 ya se ejecutó: el build compila y cumple los criterios 1 a 13, 15 y 16. Al verificarla salieron dos defectos heredados que la v2 no cubría (P11 y P12): rutas con extensión que muestran la página puente con 200, y un 404 en inglés para rutas que no existen. La v3 sólo suma esos dos |

---

## 1. Objetivo

Dos resultados, en este orden:

1. **El repo sólo contiene UnivelMas.** No queda un archivo, texto, ruta, dependencia ni variable de entorno del proyecto anterior, y el build vuelve a compilar.
2. **Lo que se ve antes de entrar dice UnivelMas.** Cuando una familia recibe el enlace por Facebook o WhatsApp, o lo encuentra en Google, el título, la descripción y la tarjeta dicen UnivelMas Academy, la promesa y el precio. Lo privado (Apartar lugar, Mi lugar) nunca se indexa.

Le habla al único perfil del PRD: papá o mamá que decide y paga. Del recorrido, implementa sólo la parte invisible del paso 1.

**Fuera de este prompt:**

- Los colores y las fuentes de `app/globals.css` y del layout: son la parte 2 (`prompts/tokens.md`).
- El header y el footer de UnivelMas (logo a la izquierda; «Entrar», «Mi lugar», «Salir» a la derecha, PRD 2): nacen con la primera pantalla que los necesite.
- La Portada real: `/es` queda como página puente (P8) hasta su prompt.

## 2. Skills leídas

- `vercel-react-best-practices`: la metadata se genera en el servidor; ningún archivo de este prompt cruza a cliente.
- No hay skill de SEO instalada. Al ejecutar se corre `find-skills`; si aparece una relevante, se lee antes de implementar.

## 3. Valores extraídos del PRD

| Valor | Dato | Origen |
| --- | --- | --- |
| Nombre del sitio | UnivelMas Academy | PRD, título y remitente de los correos (3.5) |
| Promesa | «Habla inglés con clases en vivo en formato de serie» | PRD 3.2 |
| Precio | $500.00 MXN al mes con IVA, congelado 12 meses · sin contratos | PRD 3.2 |
| Para quién | Estudiantes de 11 a 15 años, desde cero o desde A1 | PRD 1 |
| Idioma | `lang="es-MX"`, `og:locale` `es_MX` | PRD 3.4, AGENTS §14 |
| Color de la barra del navegador | `#0F0F0F` (background) | PRD 3.1 |
| URL canónica | `NEXT_PUBLIC_SITE_URL`; sin dominio, la `.netlify.app` | PRD 3.3 |

## 4. Código existente inspeccionado

Estado al 1 dic 2026, después del borrado manual. `npx tsc --noEmit` falla con 11 errores: todos son imports a archivos que ya no existen.

**Se borra** (todo es del proyecto anterior y no tiene uso en UnivelMas):

| Archivo | Qué era |
| --- | --- |
| `components/layout/site-header.tsx` | Barra con el logo y los enlaces del proyecto anterior; importa `components/sections/section`, ya borrado |
| `components/layout/mobile-menu.tsx` | Menú de teléfono de esa barra |
| `components/layout/site-footer.tsx` | Pie con la razón social y la dirección del proyecto anterior |
| `components/ui/sheet.tsx` | Panel lateral; sólo lo usaba el menú. No está en la lista de PRD 3.1 |
| `components/ui/tabs.tsx` | Pestañas; ya no lo usa nadie. No está en PRD 3.1 |
| `components/ui/analytics.tsx` | Enlace con evento de clic y vigía del hero |
| `components/ui/in-view.tsx` | Animaciones de entrada y contador de cifras de la home anterior |
| `lib/analytics.ts` | Eventos del embudo anterior (`cta_demo_click`, `resource_download`…). AGENTS §11: no hay archivo de eventos hasta que se decida proveedor |
| `content/es/nav.ts` | Enlaces «Producto», «Soluciones», «Casos de éxito», «Recursos» y el pie del proyecto anterior |
| `app/favicon.ico` | Ícono del proyecto anterior. Hasta que exista el logo (H1), el sitio va sin ícono |

**Se reescribe:**

| Archivo | Qué hace hoy | Qué le pasa |
| --- | --- | --- |
| `app/[locale]/page.tsx` | La home anterior completa y su metadata | Página puente (P8) y metadata nueva |
| `app/[locale]/layout.tsx` | Metadata base, `themeColor` blanco, dos JSON-LD del proyecto anterior y el script de un chat de soporte | Metadata nueva, `themeColor` (P6), JSON-LD nuevo (P4), sin chat. **Las fuentes no se tocan** (parte 2) |
| `app/[locale]/not-found.tsx` y `error.tsx` | Leen `ui.notFound` y `ui.error`; el copy habla del sitio anterior | Mismo código, copy nuevo (P9) |
| `content/types.ts` | `SiteContent` con home, roles, diagramas, nav, ui y seo; importa tipos de un archivo borrado | Queda `{ puente, ui, seo }` (P7) |
| `content/es/index.ts` | Arma el paquete con archivos borrados | Arma `{ puente, ui, seo }` |
| `content/es/ui.ts` | Copy del header anterior, error y 404 | Sólo `skipLink`, `error` y `notFound` (P9) |
| `content/es/seo.ts` | Título, dirección, empresa matriz y categoría de software del proyecto anterior | Copy nuevo (P1, P2, P4) |
| `lib/seo.ts` | `SITE_NAME` del proyecto anterior, logo borrado, `Organization` y `SoftwareApplication` | `SITE_NAME`, rutas indexables y JSON-LD nuevos (P3, P4) |
| `app/robots.ts` | Permite todo | Suma los `Disallow` (P3) |
| `app/sitemap.ts` | Una entrada por locale | Recorre las rutas indexables (P3) |
| `.env.example` | `NEXT_PUBLIC_SITE_URL`, el destino de leads y la llave del chat del proyecto anterior | Sólo `NEXT_PUBLIC_SITE_URL` (AGENTS §12: el resto entra con Registro) |
| `package.json` y `package-lock.json` | Dependencias `@hugeicons/*`, sólo las usaba `sheet.tsx`; el lock dice versión `0.3.2` y `package.json` `0.0.0` | Sin `@hugeicons/*` (P10); el lock se sincroniza a `0.0.0` |

**Se agrega (v3):**

| Archivo | Qué hace |
| --- | --- |
| `app/[locale]/[...resto]/page.tsx` | Atrapa las rutas inexistentes bajo un idioma y llama a `notFound()` (P12) |

`app/[locale]/layout.tsx` suma `dynamicParams = false` (P11).

**Se agrega (v5):**

| Archivo | Qué hace |
| --- | --- |
| `app/icon.svg` | Copia verbatim de `public/icono.svg`: el ícono de la pestaña (P13) |
| `app/[locale]/opengraph-image.tsx` | Genera en el build la imagen para compartir de 1200 × 630 (P5) |
| `app/[locale]/apple-icon.tsx` | Genera en el build el ícono de 180 × 180 para la pantalla de inicio del iPhone (P14) |

**Se reescribe (v5):** `lib/seo.ts` (suma `logo` al `EducationalOrganization`, P4), `content/types.ts` y `content/es/seo.ts` (suman `share.imageAlt`, P5), `app/[locale]/page.tsx` (`twitter.card` pasa a `summary_large_image`, P5).

**El logo (`public/logo.svg`, nivel B).** Lectura del archivo como texto: `viewBox="0 0 320 320"`, fondo `<rect>` `#0F0F0F` (el background de PRD 3.1) y los cuatro colores de temporada `#FA1859`, `#FF5500`, `#85DC01` y `#00D7FC` (PRD 3.1 y `design/colores.json`). La palabra está en trazos (`<path>`), no en `<text>`, así que no depende de fuentes. No tiene keyframes ni estado. No se rediseña ni se recorta. **No discrepa** de ningún valor del PRD.

**No se toca:** `proxy.ts` (redirige `/` → `/es` conservando `?origen=`, y no redirige archivos con extensión), `lib/i18n.ts`, `lib/utils.ts`, `components/ui/button.tsx`, `card.tsx` y `badge.tsx` (están en PRD 3.1; sus tamaños y colores se revisan en la parte 2), `app/globals.css`.

## 5. Propuestas pendientes de aprobación

**P1 · Título de la Portada** (≤ 60 caracteres, para que Google no lo corte):
`Inglés en vivo para tu hijo de 11 a 15 años · UnivelMas`
Para compartir, sin la marca (la tarjeta ya la muestra): `Inglés en vivo para tu hijo de 11 a 15 años`.
Plantilla para las demás rutas: `%s · UnivelMas Academy`.

**P2 · Descripción** (≈ 140 caracteres, sólo con datos de PRD 3.2):
`Habla inglés con clases en vivo en formato de serie. $500.00 MXN al mes con IVA, sin contratos.`
Es la de la Portada y la descripción por defecto del sitio.

**P3 · Rutas de las pantallas e indexación** (AGENTS §15 deja aquí esta decisión):

| Pantalla | Ruta | Se indexa | Va en el sitemap | En `robots.txt` |
| --- | --- | --- | --- | --- |
| Portada | `/es` | Sí | Sí | Permitida |
| Registro | `/es/registro` | Sí | Sí, cuando exista | Permitida |
| Clase demo | `/es/clase-demo` | **No** (`noindex`) | No | Permitida |
| Apartar lugar | `/es/apartar` | No (`noindex`) | No | `Disallow` |
| Mi lugar | `/es/mi-lugar` | No (`noindex`) | No | `Disallow` |

Por qué la Clase demo **no** se indexa: el PRD la hace pública para que una familia pueda reenviar el enlace, no para que llegue gente desde Google. Indexada, se ve sin registrarse: baja el número de registrados (el denominador de la métrica norte) y Santiago no recibe el WhatsApp de esa familia. Queda fuera de `Disallow` para que Google pueda leer su `noindex`. **Es la decisión que más conviene revisar.**

Hoy sólo existe `/es`. Este prompt escribe `robots.txt` con los dos `Disallow` y una lista de rutas indexables en `lib/seo.ts` que el sitemap recorre. Cada pantalla, al construirse, se suma a esa lista si se indexa y declara su propio `robots` en su `generateMetadata`.

**P4 · Datos estructurados**, con datos de PRD 3.2:

- `EducationalOrganization`: `name` UnivelMas Academy, `url` (la Portada), `description` (P2), `logo` con la URL absoluta de `/icono.svg`: el + cuadrado de 512 px (Google pide un logo cuadrado de al menos 112 px; el horizontal mide 56 de alto). Sin dirección: el PRD no la trae.
- `Course`: `name` «Inglés en vivo de 12 meses para estudiantes de 11 a 15 años» (**nombre propuesto**: el PRD no le da nombre al programa), `description` (la promesa), `provider` UnivelMas Academy, `inLanguage` `en` (la materia), `offers` con `price` `500.00`, `priceCurrency` `MXN` y `category` «Mensualidad». Sin precio tachado ni descuentos.

El JSON se escapa (`<` → `<`) antes de insertarlo.

**P5 · Imagen para compartir** (v5): PRD 4 prohíbe fotos de alumnos o familias, así que la tarjeta es **sólo el logo**. Va centrado a 630 × 630 sobre un lienzo de 1200 × 630 en `#0F0F0F`. Como el fondo del logo es ese mismo color, no se ve una orilla. No lleva texto encima porque el título y la descripción de P1 y P2 ya viajan en la tarjeta.

- Facebook y WhatsApp no aceptan SVG en `og:image`, así que se genera un PNG con `ImageResponse` de `next/og`, que ya viene con Next: **sin dependencia nueva**. `app/[locale]/opengraph-image.tsx` lee `public/logo.svg` (horizontal, 352 × 56) con `readFile` y lo pinta como `<img>` con data URL, a 880 px de ancho y el alto que da su proporción (`LOGO_RATIO`), para no deformarlo. Se genera estático en el build.
- Vive en `[locale]` y no en `app/` porque el root layout está ahí. Su URL (`/es/opengraph-image…`) empieza con el idioma, así que `proxy.ts` no la toca.
- `alt` (copy en `content/es/seo.ts`, `share.imageAlt`): **«Logo de UnivelMas Academy»**. Se exporta estático tomándolo de `DEFAULT_LOCALE`. Cuando exista un segundo idioma, se cambia a `generateImageMetadata`.
- `twitter.card` pasa a `summary_large_image`. No se crea `twitter-image`: X usa `og:image` cuando falta `twitter:image`.
- La imagen aplica a todas las rutas bajo `/es`, incluidas las privadas futuras. No importa, porque esas no se indexan.

**P13 · Ícono de la pestaña** (v5): `app/icon.svg`, copia verbatim de `public/icono.svg` (el + solo, diseñado por Santiago el 11 dic 2026: 512 × 512, sin fondo, cada barra con degradado de su color de temporada; nivel B, no se edita). Next emite `<link rel="icon" href="/icon.svg?…" type="image/svg+xml" sizes="any">`. Va en `app/` y no en `[locale]` porque su URL lleva extensión (`/icon.svg`) y el proxy la deja pasar. **Se descartó `icon.tsx` generado**: su URL es `/icon`, sin extensión, y el proxy la redirigiría a `/es/icon`. **No se agrega `favicon.ico`**: los navegadores actuales usan el `<link>` y `/favicon.ico` sigue en 404 (criterio 17). El archivo queda duplicado en `public/` y en `app/` porque la convención de Next exige que el ícono viva en `app/`. `public/icono.svg` se queda para el JSON-LD y el ícono de iPhone (P14).

**P14 · Ícono de pantalla de inicio en iPhone** (v5): iOS no acepta SVG. `app/[locale]/apple-icon.tsx` genera un PNG de 180 × 180 con `public/icono.svg` (el + cuadrado) a sangre, también con `ImageResponse` y estático en el build. Vive en `[locale]` por la misma razón que P5: `/apple-icon`, sin extensión, chocaría con el proxy.

**P6 · Color de la barra del navegador**: `themeColor` `#0F0F0F`, el background del PRD. Va en `viewport`, no en un componente, así que no rompe AGENTS §5. Hasta la parte 2 la página seguirá con fondo claro: el desajuste es esperado.

**P7 · Forma del contenido**: `SiteContent` queda con tres piezas.

- `puente`: `title` (la promesa) y `price` (el precio), para P8.
- `ui`: `skipLink`, `error` (`title`, `body`, `retry`) y `notFound` (`eyebrow`, `title`, `body`, `cta`).
- `seo`: `siteDescription`, `home` (`title`, `socialTitle`, `ogLocale`), `organization` (`description`), `course` (`name`, `description`, `priceCategory`) y, desde la v5, `share` (`imageAlt`).

**P8 · Página puente en `/es`**: hasta el prompt de la Portada, `/es` muestra sólo `<main id="contenido">` con un `<h1>` (la promesa) y un párrafo (el precio), centrados, con las clases de Tailwind que ya existen. Sin header, sin footer, sin botones ni enlaces. Así hay un `h1` por página (AGENTS §11), el skip-link tiene destino y no se inventa nada que no esté en el PRD.

**P9 · Copy de las pantallas de sistema** (el PRD no las trae; voz de AGENTS §1):

| Campo | Texto propuesto |
| --- | --- |
| `skipLink` | Saltar al contenido |
| `error.title` | La página no cargó |
| `error.body` | Vuelve a intentarlo en un momento. Lo que escribiste no se pierde. |
| `error.retry` | Intentar de nuevo |
| `notFound.eyebrow` | Error 404 |
| `notFound.title` | Esta página no existe |
| `notFound.body` | Puede que el enlace esté incompleto. Desde la portada sigues donde ibas. |
| `notFound.cta` | Ir a la portada |

**P11 · Idiomas que no existen dan 404**: hoy `[locale]` acepta cualquier valor. Como `proxy.ts` no toca las rutas con extensión, `/favicon.ico` o `/loquesea.txt` llegan como si fueran un idioma y muestran la página puente con código 200: contenido duplicado para Google. Se agrega `export const dynamicParams = false` en `app/[locale]/layout.tsx`, así sólo existen los idiomas de `LOCALES`. Esas rutas devuelven 404 con la página por defecto de Next, porque no hay layout de idioma desde el cual pintar la nuestra. Es aceptable: nadie llega ahí desde un enlace de UnivelMas.

**P12 · 404 dentro de `/es`** (aprobada, opción A): sin una ruta que atrape las URLs inexistentes, `/es/no-existe` muestra el 404 en inglés de Next. Se agrega `app/[locale]/[...resto]/page.tsx`, que sólo llama a `notFound()`. Resultado verificado: el código HTTP es 404 (lo que cuenta para buscadores) y el contenido de P9 viaja en el payload de React, pero **el HTML del servidor llega sin él**: con el root layout dentro de un segmento dinámico, Next no pinta `not-found.tsx` en el servidor (lo dice su guía de `not-found`). El 404 en español se ve cuando carga el JavaScript. Se descartó `global-not-found.js` (opción B), que sí lo pintaría en el servidor, porque en Next 16 es experimental y obliga a repetir el `<html>` y las fuentes. Se revisa si sale de experimental. Cuando una pantalla del recorrido se construye, su ruta propia gana sobre esta, sin tocarla.

**P10 · Dependencias**: se quitan `@hugeicons/react` y `@hugeicons/core-free-icons`, que sólo usaba `sheet.tsx`. Vuelven solas cuando `npx shadcn add` instale el primer componente que las pida (Dialog, Accordion o Select), porque `components.json` ya declara `hugeicons` como librería de íconos. `@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge` y `tw-animate-css` se quedan: los usan `button`, `badge` y `globals.css`.

## 6. Huecos

| # | Hueco | Quién lo cierra | Efecto aquí |
| --- | --- | --- | --- |
| H1 | ~~Archivo del logo y del favicon~~ **Cerrado el 2 dic 2026**: `public/logo.svg` | Santiago, desde el UI kit | El 9 dic 2026 `public/logo.svg` pasó a horizontal (352 × 56, «univel + Academy») y se usa sólo en P5. Santiago aprobó el 11 dic 2026 que P4, P13 y P14 usen `public/icono.svg`, el + solo y cuadrado, en el archivo que él diseñó |
| H3 | El header con el logo | La primera pantalla que lo necesite (PRD 2) | Fuera de este prompt: el logo aún no se pinta en pantalla |
| H2 | Dominio | Santiago (PRD 3.3) | La canónica sale de `NEXT_PUBLIC_SITE_URL`, configurada en Netlify. Al llegar el dominio sólo cambia esa variable |

## 7. Archivos que cambian

Exactamente los de la sección 4: «Se borra», «Se reescribe», «Se agrega (v3)», «Se agrega (v5)» y «Se reescribe (v5)». Ningún otro. `public/logo.svg` no se edita.

## 8. Requisitos de implementación y seguridad

- Todo el copy vive en `content/es/`; ningún texto ni nombre en crudo en `layout.tsx`, `page.tsx`, `error.tsx` o `not-found.tsx`.
- La metadata se genera en el servidor. Sólo `error.tsx` sigue siendo `'use client'` (Next lo exige).
- TypeScript estricto, sin `any`, sin tipos ni campos huérfanos.
- Ningún dato fuera de PRD 3.2 entra a pantalla, metadata o JSON-LD.
- Ningún teléfono, correo personal ni dato bancario del PRD entra a estos archivos (AGENTS §0).
- Sin dependencias nuevas. Las dependencias se quitan con `npm uninstall`, no editando el JSON a mano.

## 9. Criterios de aceptación

| # | Criterio | Cómo se verifica |
| --- | --- | --- |
| 1 | No existe ninguno de los archivos de «Se borra» | `ls` de cada ruta |
| 2 | Ningún archivo del repo menciona al proyecto anterior, su empresa matriz, su chat ni su proveedor de hosting anterior | El `grep` de la sección 10 no devuelve nada |
| 3 | `npm run build`, `npm run typecheck` y `npm run lint` pasan | Salida de los comandos |
| 4 | `/es` muestra un solo `h1` con la promesa y un párrafo con el precio, nada más | `curl` de `/es` |
| 5 | El `<title>` de `/es` es el de P1 | `curl` de `/es` |
| 6 | La `meta description` y `og:description` son el texto de P2 | `curl` de `/es` |
| 7 | `og:site_name` es «UnivelMas Academy» y `og:locale` es `es_MX` | `curl` de `/es` |
| 8 | La canónica es `NEXT_PUBLIC_SITE_URL` + `/es` | `curl`, con la variable en `.env.local` |
| 9 | `<html lang="es-MX">` y `<meta name="theme-color" content="#0F0F0F">` | `curl` de `/es` |
| 10 | El JSON-LD se parsea y trae un `EducationalOrganization` con `logo` absoluto a `/icono.svg` y un `Course` con oferta `500.00` `MXN` | Extraer el `<script type="application/ld+json">` y pasarlo por `JSON.parse` |
| 11 | `og:image` es absoluta, de `1200` × `630` y `image/png`, con `og:image:alt` «Logo de UnivelMas Academy»; `twitter:card` es `summary_large_image` | `curl` de `/es` |
| 12 | `robots.txt` tiene `Disallow: /es/apartar`, `Disallow: /es/mi-lugar` y la URL del sitemap | `curl` de `/robots.txt` |
| 13 | `sitemap.xml` lista sólo `/es` | `curl` de `/sitemap.xml` |
| 14 | Una ruta inexistente (`/es/no-existe`) muestra el 404 con el copy de P9 | `curl` de esa ruta |
| 15 | `.env.example` sólo declara `NEXT_PUBLIC_SITE_URL` | Leer el archivo |
| 16 | `package.json` no tiene `@hugeicons/*` y el lock dice `0.0.0` | Leer los dos archivos |
| 17 | `/favicon.ico` y `/loquesea.txt` responden 404, no la página puente | `curl -s -o /dev/null -w "%{http_code}"` de cada ruta |
| 18 | `/es/no-existe` responde 404, y en el navegador (con JavaScript) muestra el `h1` «Esta página no existe». El HTML del servidor no lo trae: es esperado (P12) | `curl -s -o /dev/null -w "%{http_code}"` de esa ruta, y abrirla en el navegador |
| 19 | La URL de `og:image` responde 200 con `image/png`, y el PNG muestra el logo centrado y completo sobre `#0F0F0F`, sin orillas | `curl -sI` de la URL y abrir el PNG |
| 20 | `/es` trae `<link rel="icon">` hacia `/icon.svg` con `type="image/svg+xml"`, y esa URL responde 200 sin redirigir | `curl` de `/es` y `curl -s -o /dev/null -w "%{http_code}"` del ícono |
| 21 | `/es` trae `<link rel="apple-touch-icon">` de `180x180`, y su URL responde 200 con `image/png` | `curl` de `/es` y `curl -sI` del ícono |
| 22 | `app/icon.svg` es idéntico byte a byte a `public/icono.svg` | `cmp` de los dos archivos |

## 10. Checks y pruebas manuales

```bash
npm run build && npm run typecheck && npm run lint
```

Criterio 2. Busca en todo el repo, salvo dependencias, build y el PRD local:

```bash
grep -rniE "inn[c]entives|nei[t]ek|ti[d]io|[.]vercel|en [V]ercel" --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=.agents --exclude-dir=docs --exclude=package-lock.json .
```

`.agents/` queda fuera porque son las skills instaladas (AGENTS §2), que no escribimos nosotros. Los corchetes del patrón evitan que el `grep` encuentre este mismo prompt; las skills `vercel-*` son legítimas y no coinciden.

```bash
npm run start
```

Con el servidor arriba, en otra terminal:

```bash
curl -s localhost:3000/es | grep -oE '<(title|meta|link|h1)[^>]*>[^<]*' | grep -iE 'title|description|og:|twitter:|canonical|theme-color|h1'
```

```bash
curl -s localhost:3000/robots.txt; curl -s localhost:3000/sitemap.xml
```

```bash
curl -s localhost:3000/es/no-existe | grep -oE '<h1[^>]*>[^<]*'
```

Criterios 19 a 22:

```bash
curl -s localhost:3000/es | grep -oE '<(meta|link)[^>]*(og:image|twitter:card|rel="icon"|apple-touch-icon)[^>]*>'
cmp public/icono.svg app/icon.svg && echo idénticos
```

Prueba manual de la tarjeta: en el deploy preview de Netlify, pega la URL en el depurador de Facebook (Sharing Debugger) y confirma título, descripción, nombre del sitio y **la imagen con el logo**. Mándate el enlace por WhatsApp y confirma que la vista previa muestra el logo.

Se reporta en tres cubetas, criterio por criterio: cumple · no cumple · no verificable.
