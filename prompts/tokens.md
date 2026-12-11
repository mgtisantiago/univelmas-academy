# Prompt · Tokens de color y tipografía

| Campo | Valor |
| --- | --- |
| Versión | 2 |
| Sale del PRD | PRD-Ejecutable v3 (1 dic 2026): bloque 3.1 |
| Entrada de diseño | `design/colores.json` (JSON, 2 dic 2026), «UnivelMas», versión 1 del UI kit |
| Nivel de AGENTS §4 | **A — Contrato visual.** El JSON es un formato que §4 no lista; se lee como texto y sus hex son contrato |
| Qué cambió desde la v1 | La v1 no se ejecutó. Se ajusta a lo que pasó después de escribirla: (1) `prompts/seo.md` v5 agregó un segundo `#0F0F0F` en `lib/seo.ts` para las imágenes generadas, y el criterio 7 de la v1 fallaría; P8 lo une en una sola constante. (2) Llegó el logo y se cierra H1. (3) La revisión se hace con `npm run dev`; `npm run build` corre una sola vez, al final (sección 10). (4) Tras `npm update` (2 dic 2026), `@base-ui/react` 1.9.0 y `tailwindcss` 4.3.5; el build pasa con ellas |
| Versión 1 | Primera generación. Es la parte 2 de la migración (AGENTS §0): reemplaza la última herencia, los colores y las fuentes |

---

## 1. Objetivo

Que todo el sitio pinte con la paleta de UnivelMas y sus dos fuentes, **respetando la estructura de tokens de shadcn**: los mismos nombres (`background`, `primary`, `muted-foreground`…), el mismo mecanismo (`:root` + `@theme inline`) y, para lo que la paleta no define, los valores del tema oscuro de shadcn. Después de este prompt no queda ningún color, fuente ni token del proyecto anterior.

No implementa ningún paso del recorrido: es la base visual de las 5 pantallas.

**Fuera de este prompt:** los tamaños y variantes de los componentes (`button.tsx` tiene dos tamaños extra, `xl` y `hero`, que se revisan en el prompt de la Portada, la primera pantalla con botón principal); pintar el logo en pantalla (nace con el header, en la primera pantalla que lo necesite).

## 2. Skills leídas

- `frontend-design`: la jerarquía tipográfica sale de dos familias con papeles fijos (Alan Sans titula, Space Grotesk todo lo demás), sin una tercera.
- `shadcn` (MCP y registro público): valores del tema oscuro `neutral` v4, sacados de `https://ui.shadcn.com/r/colors/neutral.json` (`cssVarsV4.dark`). El proyecto usa `style: base-mira` y `baseColor: neutral` (`components.json`).

## 3. Valores extraídos

### 3.1 La paleta del JSON, contra PRD 3.1

| Token del JSON | Hex | Uso según el JSON | En PRD 3.1 | ¿Coinciden? |
| --- | --- | --- | --- | --- |
| `fondo` | `#0F0F0F` | Fondo principal | background | Sí |
| `fondo-noche` | `#0B1B3A` | Degradados radiales hacia fondo, tarjetas grandes | — | No está en el PRD |
| `superficie` | `#1A1D24` | Tarjetas | card | Sí |
| `texto` | `#FFFFFF` | Texto principal | foreground | Sí |
| `texto-suave` | `#C9CFDB` | Textos secundarios | muted-foreground | Sí |
| `texto-tenue` | `#9AA3B5` | Datos menores: duración, fecha | texto tenue | Sí |
| `t1-rosa` | `#FA1859` | Temporada 1 | Sólo en el logo | — |
| `t2-naranja` | `#FF5500` | Temporada 2 | Sólo en el logo | — |
| `t3-verde` | `#85DC01` | Temporada 3 | Sólo en el logo | — |
| `t4-cian` | `#00D7FC` | Temporada 4; texto encima en `#0F0F0F` | primary, con texto `#0F0F0F` | Mismo hex |

**Ningún valor discrepa.** Dos notas, que no detienen el trabajo:

- **El cian tiene dos papeles.** En el JSON es el color de la Temporada 4; en el PRD es el color de la acción principal y dice expresamente «El cian del botón es color de marca, no de temporada». Mismo hex, distinto significado. En la webapp manda el PRD (AGENTS §0): `primary` = `#00D7FC` como marca.
- **El JSON es del UI kit de publicaciones** (sus usos hablan de publicaciones, portadas y diapositivas). Por eso trae colores que la webapp no usa como token: los de temporada sólo viven en el logo (PRD 3.1), que es un archivo, no CSS.

### 3.2 Colores que no están en el JSON pero sí en el PRD

| Token | Hex | Equivalente | Texto encima |
| --- | --- | --- | --- |
| `success` | `#05DF72` | Tailwind green-400 | `#0F0F0F` |
| `warning` | `#FFB900` | Tailwind amber-400 | `#0F0F0F` |
| `destructive` | `#FF6467` | Tailwind red-400 = el `destructive` oscuro de shadcn, `oklch(0.704 0.191 22.216)` | `#0F0F0F` |

### 3.3 Tipografía (PRD 3.1)

| Papel | Familia | En `next/font/google` |
| --- | --- | --- |
| Títulos (`h1`–`h6`, `font-heading`) | Alan Sans | Disponible, variable 300–900, subsets `latin` y `latin-ext` |
| Todo lo demás (`font-sans`) | Space Grotesk | Disponible, variable 300–700 |

### 3.4 Contraste (WCAG)

Todos los pares de texto pasan AA (4.5:1). No hay nada que reportar a Santiago.

| Texto | Fondo | Contraste |
| --- | --- | --- |
| `#FFFFFF` | `#0F0F0F` / `#1A1D24` | 19.17 / 16.87 |
| `#C9CFDB` | `#0F0F0F` / `#1A1D24` | 12.26 / 10.79 |
| `#9AA3B5` | `#0F0F0F` / `#1A1D24` | 7.56 / 6.65 |
| `#0F0F0F` | cian / verde / ámbar / rojo | 11.07 / 10.78 / 11.13 / 6.64 |
| rojo, ámbar, verde como texto | `#0F0F0F` | 6.64 / 11.13 / 10.78 |
| Anillo de foco de shadcn (`oklch(0.556 0 0)` ≈ `#737373`) | `#0F0F0F` | 4.04 (un indicador de foco necesita 3:1) |

## 4. Código existente inspeccionado

| Archivo | Hoy | Herencia |
| --- | --- | --- |
| `app/globals.css` | Tema **claro** del proyecto anterior: blanco, azul `#2A3180`, crema `#FAF8F5`, naranja `brand-accent`; radio de 14px; dos sombras de marca (`shadow-stage`, `shadow-lift`); tamaño `text-2xs`; contenedor `container-page` de 1440px; `scroll-padding-top` para un header que ya no existe; keyframes `marquee` de una tira de logos borrada. La variante `dark` está anclada a la clase `.dark`, que nunca se aplica | Todo, salvo la estructura de shadcn (imports, `@theme inline`, `@layer base`) |
| `app/[locale]/layout.tsx` | Carga IBM Plex Sans, Space Grotesk (como títulos) y Geist Mono | Las tres familias y sus papeles |
| `app/[locale]/not-found.tsx` | El rótulo «Error 404» usa `text-2xs` y `text-brand-accent-foreground` | Dos clases que dejan de existir |
| `lib/seo.ts` | `IMAGE_BACKGROUND = "#0F0F0F"`, el fondo de las imágenes que genera `ImageResponse` (prompts/seo.md v5). Satori no lee variables CSS, así que ahí el hex es inevitable | No: es de UnivelMas. Se renombra (P8) |
| `app/[locale]/opengraph-image.tsx`, `apple-icon.tsx` | Importan `IMAGE_BACKGROUND` | No. Sólo cambia el nombre del import (P8) |
| `public/logo.svg`, `public/icono.svg`, `app/icon.svg` | El logo, con los cuatro colores de temporada | No. Nivel B: no se tocan. Son los únicos lugares donde viven esos colores (PRD 3.1) |
| `components/ui/button.tsx`, `badge.tsx`, `card.tsx` | Primitivas de shadcn: usan sólo tokens (`bg-primary`, `border-border`…) y traen reglas `dark:` pensadas para fondo oscuro | No: son de shadcn. `button.tsx` suma `xl` y `hero` (fuera de alcance, sección 1) |

Uso actual de los tokens que se retiran: `brand-accent` y `text-2xs` sólo en `not-found.tsx`; `shadow-stage`, `shadow-lift`, `container-page` y `font-mono` en ningún componente.

## 5. Propuestas pendientes de aprobación

**P1 · Modo oscuro de shadcn, fijo.** Se pone la clase `dark` en `<html>` y los valores van en `:root`. Así se activan las reglas `dark:` que shadcn trae en sus primitivas (`dark:bg-input/30`, `dark:bg-destructive/20`…), que están pensadas justo para un fondo oscuro. No hay modo claro ni selector de tema (AGENTS §5). `@custom-variant dark (&:is(.dark *))` se queda como lo deja shadcn.

**P2 · Mapa de tokens de shadcn.** Columna «Origen»: JSON, PRD o shadcn (tema oscuro `neutral` v4, cuando ni el JSON ni el PRD dicen nada).

| Token de shadcn | Valor | Origen |
| --- | --- | --- |
| `background` | `#0F0F0F` | JSON `fondo` |
| `foreground` | `#FFFFFF` | JSON `texto` |
| `card` | `#1A1D24` | JSON `superficie` |
| `card-foreground` | `#FFFFFF` | JSON `texto` |
| `popover` | `#1A1D24` | Igual que `card`, como hace shadcn |
| `popover-foreground` | `#FFFFFF` | JSON `texto` |
| `primary` | `#00D7FC` | JSON `t4-cian` / PRD primary |
| `primary-foreground` | `#0F0F0F` | PRD |
| `secondary` | `oklch(0.269 0 0)` | shadcn |
| `secondary-foreground` | `#FFFFFF` | JSON `texto` |
| `muted` | `oklch(0.269 0 0)` | shadcn |
| `muted-foreground` | `#C9CFDB` | JSON `texto-suave` |
| `accent` | `oklch(0.269 0 0)` | shadcn (es la superficie de hover de menús, no un color de marca) |
| `accent-foreground` | `#FFFFFF` | JSON `texto` |
| `destructive` | `#FF6467` | PRD (= shadcn) |
| `border` | `oklch(1 0 0 / 10%)` | shadcn |
| `input` | `oklch(1 0 0 / 15%)` | shadcn |
| `ring` | `oklch(0.556 0 0)` | shadcn |
| `chart-1` … `chart-5` | Los de shadcn | shadcn. Sin uso en v1; se quedan porque son parte del tema estándar |
| `sidebar-*` | Los de shadcn | Ídem |
| `radius` | `0.625rem` (10px) | shadcn. Ni el JSON ni el PRD definen radios |

**P3 · Tokens que shadcn no trae y el PRD sí pide**, con el mismo patrón de nombre (`x` y `x-foreground`) y expuestos en `@theme inline`:

| Token | Valor | Clase de Tailwind |
| --- | --- | --- |
| `success` / `success-foreground` | `#05DF72` / `#0F0F0F` | `bg-success`, `text-success-foreground` |
| `warning` / `warning-foreground` | `#FFB900` / `#0F0F0F` | `bg-warning`, `text-warning-foreground` |
| `destructive-foreground` | `#0F0F0F` | Para un fondo rojo sólido; las primitivas siguen usando `text-destructive` sobre `bg-destructive/10` |
| `subtle-foreground` | `#9AA3B5` | `text-subtle-foreground`, el «texto tenue» del PRD (duración, fecha) |

**P4 · Lo que no entra como token:**

- `fondo-noche` (`#0B1B3A`): el PRD no lo usa en ninguna pantalla. Entra como token cuando una pantalla lo pida, en el prompt de esa pantalla (AGENTS §14: nada sin consumidor).
- Los cuatro colores de temporada: viven sólo en el archivo del logo (PRD 3.1).

**P5 · Fuentes.** `layout.tsx` carga sólo dos familias, como fuentes variables (un archivo por familia, todos los pesos), subset `latin`, `display: "swap"`:

- Space Grotesk → variable `--font-space-grotesk` → `--font-sans`, que shadcn aplica a `html`.
- Alan Sans → variable `--font-alan-sans` → `--font-heading`, aplicada a `h1`–`h6` en `@layer base`.

Se retiran IBM Plex Sans y Geist Mono. `--font-mono` deja de redefinirse: si algún día hace falta, Tailwind trae su pila monoespaciada por defecto.

**P6 · Limpieza de `globals.css`.** Se retiran `brand-accent`, `shadow-stage`, `shadow-lift`, `text-2xs`, `container-page`, `scroll-padding-top` y los keyframes `marquee`. Se queda `overflow-x: clip` en `html` como red de seguridad contra el scroll horizontal, con un comentario sin referencias al proyecto anterior. Los comentarios que hablaban de «light-only» y del diseño anterior se reescriben.

**P7 · El rótulo del 404.** «Error 404» pasa de `text-2xs text-brand-accent-foreground` a `text-xs text-muted-foreground`. Es el único consumidor de los tokens retirados.

**P8 · Un solo hex fuera de `globals.css`.** Hoy `#0F0F0F` está escrito dos veces fuera de `globals.css`: `themeColor` en `layout.tsx` e `IMAGE_BACKGROUND` en `lib/seo.ts`. Ninguno puede leer la variable CSS: `viewport` es metadata y Satori pinta sin CSS. Se unen en una constante, `BRAND_BACKGROUND` en `lib/seo.ts`, con un comentario que diga que es copia de `--background` y que cambian juntas. `layout.tsx` la usa en `themeColor`; `opengraph-image.tsx` y `apple-icon.tsx` cambian sólo el nombre del import. Así el hex existe dos veces en el repo (`globals.css` y esa constante) en lugar de tres.

## 6. Huecos

| # | Hueco | Quién lo cierra | Efecto aquí |
| --- | --- | --- | --- |
| H1 | ~~Archivo del logo~~ **Cerrado el 2 dic 2026**: `public/logo.svg` | Santiago | Los colores de temporada viven sólo en el logo, como pide PRD 3.1. No entran como token |
| H2 | Radios y espaciados del UI kit | Santiago, si el UI kit los define | Se usa el radio de shadcn (10px) y la escala de Tailwind. Si el UI kit trae otros, entran en una v2 de este prompt |

## 7. Archivos que cambian

- `app/globals.css`: tokens nuevos (P1, P2, P3) y limpieza (P6).
- `app/[locale]/layout.tsx`: fuentes (P5) y la clase `dark` en `<html>` (P1).
- `app/[locale]/not-found.tsx`: el rótulo (P7).
- `lib/seo.ts`: `IMAGE_BACKGROUND` → `BRAND_BACKGROUND` (P8).
- `app/[locale]/opengraph-image.tsx` y `apple-icon.tsx`: sólo el nombre del import (P8).

Ningún otro archivo cambia. `components/ui/`, `public/logo.svg`, `public/icono.svg` y `app/icon.svg` no se tocan.

## 8. Requisitos de implementación

- Los hex y oklch viven **sólo** en `app/globals.css` (AGENTS §5). La única excepción es `BRAND_BACKGROUND` en `lib/seo.ts` (P8), para lo que no puede leer CSS: `themeColor` y las imágenes generadas.
- Se conserva la forma de shadcn: `@import "shadcn/tailwind.css"`, el bloque `@theme inline` que mapea `--color-*` a las variables, y `@layer base`.
- Sin dependencias nuevas.

## 9. Criterios de aceptación

| # | Criterio | Cómo se verifica |
| --- | --- | --- |
| 1 | `<html>` lleva la clase `dark` | `curl` de `/es` |
| 2 | El fondo de la página es `#0F0F0F` y el texto `#FFFFFF` | `getComputedStyle(document.body)` en el navegador |
| 3 | El `h1` se pinta en Alan Sans y el párrafo en Space Grotesk | `getComputedStyle(...).fontFamily` en el navegador |
| 4 | Cada token de P2 y P3 existe en `:root` con su valor | Leer `app/globals.css` |
| 5 | `bg-success`, `bg-warning`, `text-subtle-foreground` y `text-destructive-foreground` existen como utilidades | Revisar que sus `--color-*` estén en `@theme inline` |
| 6 | Ninguno de estos aparece en el repo: `brand-accent`, `shadow-stage`, `shadow-lift`, `text-2xs`, `container-page`, `marquee`, `IBM_Plex`, `Geist_Mono`, `#2a3180`, `#faf8f5`, `#f59b1b` | `grep -rni` (sección 10) |
| 7 | Ningún componente ni página escribe un hex o un oklch | `grep` de la sección 10 → una sola línea: `BRAND_BACKGROUND` en `lib/seo.ts` |
| 8 | Sólo se descargan dos familias de fuentes | Con `npm run dev`: pestaña Network del navegador, filtro «Font» |
| 9 | `npm run typecheck` y `npm run lint` pasan tras cada cambio; `npm run build` pasa una vez, al final | Salida de los comandos |
| 10 | La imagen para compartir y los íconos se ven igual que antes: logo sobre `#0F0F0F` | Con `npm run dev`, abrir `/es/opengraph-image` y `/es/apple-icon` |
| 11 | `<meta name="theme-color" content="#0F0F0F">` sigue igual | Ver el código fuente de `/es` |

## 10. Checks y pruebas manuales

**La revisión se hace con `npm run dev`** (decisión de Santiago, 2 dic 2026): es lo que se usa en desarrollo y recarga al guardar. `npm run build` corre **una sola vez, al final**. No es opcional: este prompt cambia `layout.tsx` y sus fuentes, y AGENTS §12 exige el build cuando se tocan módulos de servidor. Además es lo que detecta errores que `dev` deja pasar.

Durante el trabajo:

```bash
npm run typecheck && npm run lint
```

```bash
grep -rniE "brand-accent|shadow-(stage|lift)|text-2xs|container-page|marquee|IBM_Plex|Geist_Mono|#2a3180|#faf8f5|#f59b1b" app components lib content
```

```bash
grep -rnE "#[0-9a-fA-F]{6}|oklch\(" app components lib content --include='*.tsx' --include='*.ts'
```

```bash
npm run dev
```

Abre http://localhost:3000/es: fondo casi negro, promesa en blanco con Alan Sans, precio en gris claro con Space Grotesk. Abre http://localhost:3000/es/no-existe: el rótulo «Error 404» en gris claro, no en naranja.

Abre http://localhost:3000/es/opengraph-image: el logo centrado sobre fondo casi negro (criterio 10).

Al terminar, con el servidor de desarrollo apagado:

```bash
npm run build
```

Se reporta en tres cubetas, criterio por criterio: cumple · no cumple · no verificable.
