# Prompt · Portada

| Campo | Valor |
| --- | --- |
| Versión | 8 |
| Sale del PRD | PRD-Ejecutable v3.3 (9 dic 2026): bloques 1 a 4 y «Pantalla 1 · Portada». La v3.3 ya trae las excepciones de esta pantalla (3.5) |
| Entrada de diseño | `design/portada-version-c.html` · HTML exportado de Claude Design, «Portada · Versión C», 8 dic 2026, vista de 1440 px. **Es la única entrada y manda sobre el layout, el copy y el uso del color** |
| Nivel de AGENTS §4 | **C · Referencia estructural** para todo el HTML: se lee su estructura y se reimplementa con Next.js, React, Tailwind y shadcn. **No se copia ni una línea de su código.** **A · Contrato visual**, sólo los colores: todos sus hex ya existen como token. **B · Activo portable**, sólo la geometría del + del logo (P2) |
| Fuentes del contenido | `docs/narrativa.md` y `docs/funcionamiento.md`, para lo que el HTML deja como marcador |
| Qué cambió desde la v7 | La v7 se ejecutó el 3 dic 2026 y no gustó. Santiago diseñó la Versión C y **la Portada se regenera para replicarla** (AGENTS §3). Cambios: (a) estructura, orden, copy y color de la Versión C, tal cual; (b) del UI kit sólo los colores; radios, espaciado y tamaños salen de la escala de shadcn y Tailwind (3.3); (c) sin ilustraciones de escena: salen ocho `.svg` y entran cuatro motivos (P6); (d) Temporadas en pestañas, el método en tres pósters, la fila «Continuar viendo» y el mapa de asientos; (e) animaciones nuevas, sólo en escritorio (P7); (f) estructura para celular declarada por tramo (P12); (g) los lugares se ven también en el build de producción hasta que llegue Supabase (P15) |

---

## 1. Objetivo

Construir la Portada: **paso 1 del recorrido** (PRD 2). Una familia llega desde el anuncio, ve la promesa, la historia, el video y el precio, y toca «Ver clase demo».

**El concepto.** UnivelMas se vive como una serie. La Portada es la ficha de esa serie en una plataforma de streaming. Ahí están el billboard, el tráiler, «continuar viendo», las temporadas, los episodios y las funciones con asientos. Se toman sólo los patrones: ningún nombre, logotipo ni tipografía de una plataforma real, y ningún dato inventado («% de coincidencia», «Top 10», estrellas).

**El trabajo de este prompt es replicar la Versión C**, no rediseñarla. Lo único que se decide aquí es lo que un HTML de 1440 px no puede decir: celular y tablet, animación, accesibilidad, datos reales y los marcadores que dejó el HTML.

Todo lleva a una sola acción: «Ver clase demo». La página no pide dinero ni datos.

**Fuera de este prompt.** Todo se ve; lo que no tiene destino lleva `"#"`:

- Que «Entrar» funcione: entra con el prompt de la sesión.
- El aviso de privacidad en ventana: entra con Registro.
- Las pantallas de Temporadas y Método: llegan después del recorrido.
- Supabase: entra con Registro. Hasta entonces los lugares salen de los datos de PRD 3.4 (P15).

## 2. Skills leídas

- **`frontend-design`.** La dirección visual ya está decidida: es la Versión C. La skill se aplica a lo que el HTML no resuelve. **Firma del movimiento:** *la barra que se llena*. Las barras del + del logo, las barras de progreso de «Continuar viendo», las cuatro barras de «La herencia» y la franja final se llenan; lo demás entra con discreción (P7). **Restricción:** la escala de tamaños es la de Tailwind, sin tamaños a ojo.
- **`vercel-composition-patterns`.** El contador es una unión discriminada (`con-grupos` | `sin-grupos`), no booleanos. Las pestañas se arman componiendo la primitiva de shadcn (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`), sin props de modo. Nada se extrae sin dos consumidores o estado propio (P5).
- **`vercel-react-best-practices`.** Server Components por defecto. El único JS nuevo es el de la primitiva `Tabs`. Nada de JS para animar: todo es CSS. El video no carga hasta tocarlo.
- **`web-design-guidelines`.** Se corre sobre los archivos de la pantalla al terminar (sección 10).

## 3. Clasificación de la entrada y valores extraídos

### 3.1 Qué se descarta del HTML

**Todo su código.** Ni los estilos en línea, ni sus clases (`.w`, `.d`, `.b1`, `.seat`…), ni sus `<svg>` de íconos, ni el `<link>` a Google Fonts, ni los `<br>` que fuerzan renglones, ni los anchos fijos (`width: 662px`, `width: 600px`), ni el atributo `style-focus-visible`. **Tampoco sus errores:** «Inicio» apunta a `#metodo` y aquí apunta a `/es`; el botón del tráiler tiene `all: unset` y aquí es un `<button>` con foco visible. Se toma sólo la estructura: qué tramos hay, en qué orden, qué contiene cada uno, la jerarquía y qué color lleva cada pieza.

### 3.2 Colores: el HTML contra los tokens

Todos los colores del HTML ya existen como token, así que no entra ningún hex nuevo. Los tonos que el HTML mezcla a mano se construyen con `color-mix()` a partir de los tokens:

| Leí en el HTML | Va a |
| --- | --- |
| `#0F0F0F` | `background` |
| `#1A1D24` | `card` |
| `#0B1B3A` | `night` |
| `#FFFFFF` | `foreground` |
| `#C9CFDB` | `muted-foreground` |
| `#9AA3B5` | `subtle-foreground` |
| `#FA1859`, `#FF5500`, `#85DC01`, `#00D7FC` | `season-1` a `season-4` |
| `#2A2E37` (líneas entre renglones y bordes de pósters) | `border` |
| `#3A3F4B` (pista de las barras, borde punteado, «?» del mosaico vacío) | `input` |
| `#3B0F1E`, `#3B1A08`, `#22380A` (centro del degradado de cada póster) | `color-mix(in oklab, var(--season-N) 22%, var(--card))` |
| `#13161C` (orilla del degradado de los pósters) | `color-mix(in oklab, var(--card) 60%, var(--background))` |
| `#05070C` (orilla del degradado de «La herencia») | `background` |

### 3.3 Del UI kit, sólo los colores

Santiago decidió que del UI kit **sólo se respetan los colores**. Lo demás es de shadcn y Tailwind (AGENTS §0 y §5, actualizados).

- **Radios.** Se usa la escala de shadcn que ya está en `globals.css` (`--radius` 10 px): `sm` 6, `md` 8, `lg` 10, `xl` 14, `2xl` 18, `3xl` 22, `4xl` 26 y `full`. Cada radio del HTML va al paso más cercano:

| Leí | Va a | Dónde |
| --- | --- | --- |
| 4 y 6 px | `rounded-sm` | Recuadros «EN VIVO», «CC», «Reglas» y la pastilla del horario; etiquetas de los pósters; «Entrar» del acceso |
| 8 px | `rounded-md` | Botones del menú y del billboard |
| 10 y 12 px | `rounded-xl` | Mosaicos, pestañas, pósters y muestras |
| 16 y 20 px | `rounded-2xl` | Panel de temporada, tarjeta del plan, reglas y tarjetas de grupo |
| 24 y 28 px | `rounded-3xl` y `rounded-4xl` | Bloque de acceso y video del tráiler |
| 48 px | `rounded-[3rem]` | Las dos filas de «Los protagonistas». Ningún paso de la escala llega; es la única medida arbitraria de radio |
| 999 px | `rounded-full` | Barras, pastilla del plan, círculo de reproducir |

- **Espaciado.** Escala de Tailwind, al múltiplo de 4 más cercano. Contenedor de 1152 px con 32 px de margen: `max-w-6xl px-8`. Separaciones entre tramos: leí 72, 96, 112, 128 y 140 px y van a `lg:py-24` (96) y `lg:py-32` (128) donde el HTML pasa de 110. En celular, `py-16`. Leí 18, 22 y 26 px en huecos internos; van a `gap-4`, `gap-6` y `gap-6`.
- **Tamaños de letra.** Escala de Tailwind (P4). Hay un solo token nuevo: `--text-cartel` (13.75rem, 220 px), para los números de los pósters, porque el paso mayor de Tailwind es de 128 px.
- **Fuentes.** Alan Sans en títulos y cifras y Space Grotesk en todo lo demás. Son las del HTML y ya cargan por `next/font`.
- **Sombras.** Ninguna, como el HTML.
- **El comentario de radios de `globals.css`** se reescribe: «Radios: la escala de shadcn sobre `--radius`. El UI kit sólo aporta los colores».

### 3.4 Excepciones aprobadas (registradas en PRD v3.3)

La Versión C manda. Donde choca con el PRD o con AGENTS, se aplica la excepción y queda registrada:

| # | Qué dice la regla general | Qué hace la Portada |
| --- | --- | --- |
| E1 | La acción principal va en cian (PRD 3.1, criterio 3) | **«Ver clase demo» en blanco** (`foreground`) con texto `background`, en el menú y en el billboard. Sigue siendo la única acción principal. El cian queda como color de marca en «nivel más», «episodio» y el foco |
| E2 | Los colores de temporada nunca van en textos ni rótulos (AGENTS §5, PRD 3.1) | **Van donde los pone el HTML:** el rótulo «Estreno · Serie original» en verde; el recuadro «En vivo - 11 a 15 años» en rosa; «historia» en rosa; «episodio» en cian; «incluido» y la pastilla «Menos de $50.00 MXN por clase» en verde; «nivel más» en cian; los códigos T1 a T4; las etiquetas «Parte N de 3» y el panel de temporada, con texto `background` encima. Sigue prohibido en avisos y en el contador |
| E3 | Promesa «En 12 meses, tu hijo domina…» | `h1` «Domina y avanza en hablar inglés, con clases en vivo en formato de serie.» «12 meses» sigue en el precio |
| E4 | Historia y video de PRD 6.1 | `h2` «Un poco de nuestra historia», el texto de la Versión C y el tráiler «Así aprendemos inglés», de 2:00 min |
| E5 | Sello de confianza «CENNI B2 · Sin contratos» en la Portada | **Sólo «Sin contratos».** El Sello completo sigue en Clase demo y Apartar lugar |
| E6 | «Cómo empieza» entre las secciones | No hay tramo «Así empieza» |
| E7 | Una pieza, un color de temporada | Las partes 1, 2 y 3 del episodio van en rosa, naranja y verde |
| E8 | Preguntas cerradas al cargar (v7) | La primera, «¿Qué equipo necesita?», empieza abierta |

**Lo que no cambia:**
- El contador no usa rojo ni verde (criterio 5).
- `success`, `warning` y `destructive` conservan su significado.
- Nunca se promete más que dominar A1 y avanzar en A2.
- Ningún dato sin origen.
- «CC» se queda porque el tráiler sí lleva subtítulos (PRD 3.1).

### 3.5 Desviaciones de la v7 que siguen

Las Preguntas frecuentes van en la Portada. Temporadas y Método van en el menú y llevan a su sección. Los 4 nombres de temporada salen de `funcionamiento.md`. La narrativa sale de `narrativa.md`. El copy propuesto no nombra medio de pago, duración de trámite, canal ni formato.

## 4. Código existente inspeccionado

| Archivo | Qué pasa |
| --- | --- |
| `app/[locale]/page.tsx` | **Se reescribe** con los 11 tramos de P1. Se quedan `generateMetadata`, la lectura de `?estado=` y el selector de estados (P16) |
| `app/[locale]/layout.tsx` | Sin cambios |
| `app/globals.css` | Se quedan los tokens, el menú que se oscurece y las reglas base. **Salen** las clases de animación de la v7 sin consumidor (`.anima-acerca`, `.anima-paralaje-arte`, `.anima-pasos`, `.anima-pista-x`, `.anima-pista-y`, `.anima-punto`, `.anima-ilumina` y sus `@keyframes`). **Entran** `--text-cartel`, los fondos de P3 y las clases de P7. Se corrige el comentario de radios (3.3) |
| `components/sections/site-header.tsx` | Marca con el + (P2), «Inicio» y botón blanco (E1) |
| `components/sections/site-header-movil.tsx`, `menu-movil.tsx` | Se quedan; el Dialog suma «Inicio» |
| `components/sections/site-footer.tsx` | Estructura de la Versión C (P17) |
| `components/sections/video-youtube.tsx` | Se queda la lógica: miniatura, iframe al tocar, 10 s y error. Cambia la miniatura: contorno blanco, círculo de reproducir abajo a la izquierda y su texto (P8) |
| `components/ui/tabs.tsx` | **No existe.** Se agrega con `npx shadcn@latest add tabs`. La CLI ya mostró en la v7 tres efectos que se corrigen: no debe sobrescribir `button.tsx`; `cn` se importa de `@/lib/utils` y se quita el paquete `cn` si lo instala; los íconos de Hugeicons ya están |
| `components/ui/accordion.tsx`, `button.tsx`, `alert.tsx`, `dialog.tsx` | Se usan sin editarlos. El botón blanco es `buttonVariants()` con clases de color, sin variante nueva |
| `lib/lugares.ts` | **Cambia `getLugares()`**: devuelve los datos de PRD 3.4 también en producción, hasta el prompt de Registro (P15) |
| `lib/fechas.ts` | Sin cambios |
| `content/es/portada.ts`, `content/types.ts` | Se reescriben con el copy de P8 |
| `content/es/ui.ts` | Suma «Inicio»; «Sobre UnivelMas» pasa a «Sobre nosotros» |
| `public/ilustraciones/` | Se borran `billboard.svg`, `tiempo.svg`, `puerta.svg`, `cierre.svg`, `temporada-1.svg` a `temporada-4.svg` e `iggy.svg`: el HTML usa un círculo verde como avatar. Entran `motivo-1.svg` a `motivo-4.svg` (P6) |
| `public/logo.svg` | Se queda: lo usa el JSON-LD (`lib/seo.ts`) |
| Herencia del proyecto anterior | Ninguna en los archivos que toca este prompt |

## 5. Propuestas pendientes de aprobación

Es lo que el HTML no dice. Todo lo demás es la Versión C.

### Recorrido de los 14 enfoques (`prompts/enfoques.md`)

| # | Enfoque | Dónde queda resuelto |
| --- | --- | --- |
| 1 | Trabajo de la pantalla | Sección 1 |
| 2 | Referencias | Encabezado y 3.1: sólo la Versión C |
| 3 | Estructura | P1 |
| 4 | Copy | P8, texto por texto |
| 5 | Datos y estados | P14, P15 y P16 |
| 6 | Tipografía y color | P3 y P4 |
| 7 | Responsive | P12 |
| 8 | Movimiento | P7 |
| 9 | Accesibilidad | P13 |
| 10 | Archivos | P5 |
| 11 | Lo que aún no tiene destino | P18 |
| 12 | Desviaciones del PRD | 3.4 y 3.5 |
| 13 | Seguridad | Sección 8 |
| 14 | Criterios y checks | Secciones 9 y 10 |

### P1 · La pantalla, de arriba abajo (1440 px), igual que la Versión C

```
┌ MENÚ · transparente sobre el billboard, sólido al bajar ────────────────────┐
│ univel+Academy  Inicio Método Temporadas Precio         Entrar [Ver clase demo]│
├ 1 BILLBOARD · radial noche a la derecha, degradado a negro a la izquierda ──┤
│   ESTRENO · SERIE ORIGINAL   (verde)                                        │
│   H1 Domina y avanza en hablar inglés, con clases en vivo en formato de serie.│
│   [EN VIVO - 11 a 15 años] · 4 temporadas · Grupos de 8 [CC]                │
│   $550.00 MXN al mes con IVA, congelado 12 meses. / Sin contratos           │
│   [▶ Ver clase demo] (blanco)  [ⓘ Más información] (card, borde blanco)     │
├ 2 TRÁILER · centrado ───────────────────────────────────────────────────────┤
│   TRÁILER · 2:00 MIN · SUBTÍTULOS EN ESPAÑOL                                │
│   h2 Un poco de nuestra historia (rosa) · texto                             │
│   ┌ video 16:9 a todo el ancho, contorno blanco · (▶) Ver tráiler · 2:00 ┐  │
├ 3 ¿A DÓNDE SE VA SU TIEMPO? · h2 │ 3 renglones ───────────────────────────────┤
│   Continuar viendo                                          Su semana       │
│   [cian ▬▬▬▬▬][rosa ▬▬▬▬][naranja ▬▬▬][verde ▬▬][ ? punteado ]               │
│   ┃ Pero sin rumbo, ese tiempo se va frente a una pantalla.                 │
├ 4 TEMPORADAS #temporadas · fondo card a sangre ─────────────────────────────┤
│   h2 · texto                                                                │
│   [T1 Who am I?      ›]  ┌ panel rosa ─────────────── ? ┐                   │
│   [T2 My world · proy.]  │ TEMPORADA 1 · 12 SEMANAS       │                  │
│   [T3 My stories ·  … ]  │ Who am I?                      │                  │
│   [T4 My future ·   … ]  └ QUÉ LOGRA │ PROYECTO ──────────┘                  │
│   Conoce las 4 temporadas →                                                 │
├ 5 MÉTODO #metodo ───────────────────────────────────────────────────────────┤
│   h2 Cada semana, un episodio (cian) en tres partes · texto                 │
│   [PARTE 1 DE 3 rosa][PARTE 2 DE 3 naranja][PARTE 3 DE 3 verde]             │
│   ▌REGLAS▐ Lleva años de inglés. Hablarlo, todavía no. (franja card)        │
│   [regla][regla][regla][regla] · Conoce el método completo →                │
├ 6 LOS PROTAGONISTAS DE ESTA SERIE · centrado ───────────────────────────────┤
│   (En escena: Estudiantes · 60 min · Clases en vivo. │ ✓ ✓ ✓ )              │
│   (Detrás de cámaras: Padres de familia · 30 min · … │ ✓ ✓ ✓ )              │
├ 7 LA HERENCIA · radial noche a sangre, centrado · cita · ▬▬▬▬ · Hablar inglés.┤
├ 8 PLAN #precio · h2 «…todo incluido» (verde) │ tarjeta con borde blanco ─────┤
├ 9 FUNCIONES DISPONIBLES · Quedan 7 lugares · leyenda │ [G1][G2][G3] ─────────┤
├ 10 PREGUNTAS #preguntas · fondo card a sangre · la primera abierta ─────────┤
├ 11 CIERRE · «…vamos por un nivel más.» (cian) · bloque «¿Ya registraste?» ──┤
│ ▬▬▬▬▬▬▬▬▬▬ franja de 4 colores a sangre, 24 px ▬▬▬▬▬▬▬▬▬▬                    │
└ FOOTER · + UnivelMas Academy · Sobre nosotros · redes · enlaces ────────────┘
```

**El menú** es lo único que se aparta de la estructura: el HTML lo pone dentro del billboard y aquí es fijo, como en la v7. Arriba se ve igual que el HTML, transparente sobre el billboard, y al bajar se oscurece para que «Ver clase demo» siga a la mano.

**Criterio 1 a 375 × 667:** menú 64 · `pt-8` 32 · rótulo 20 · `h1` en `text-4xl` (unos 5 renglones, ~190) · ficha (2 renglones, ~56) · precio y «Sin contratos» (~64) · huecos (48) ≈ **474 px**. Cabe, con margen. Se verifica con captura.

### P2 · Marca: el + del logo (nivel B)

- **En el menú**, como el HTML: «univel» en Space Grotesk `font-medium`, el + y «Academy» en Alan Sans `font-extrabold`, en `text-2xl`, enlazado a `/es` con `aria-label="UnivelMas Academy, inicio"`.
- **El + es SVG en línea**, con la geometría del HTML tal cual: `viewBox="0 0 150 150"` y cuatro `rect` con `rx="14"`.
  - Arriba: `x=61 y=2 w=28 h=68`.
  - Izquierda: `x=2 y=61 w=68 h=28`.
  - Derecha: `x=80 y=61 w=68 h=28`.
  - Abajo: `x=61 y=80 w=28 h=68`.

  Los colores van por clase, en ese orden (`fill-season-3`, `fill-season-1`, `fill-season-4`, `fill-season-2`), no en hex. Va en línea para animar cada barra (P7). `aria-hidden`.
- **En el footer**, el mismo + a 16 px y «UnivelMas Academy» en `subtle-foreground`.
- No nace componente: el + es una función local en `site-header.tsx` y otra en `site-footer.tsx` (P5).

### P3 · Color, pieza por pieza (como la Versión C)

| Pieza | Color |
| --- | --- |
| Fondo de página, menú y tramos normales | `background` |
| Temporadas, Preguntas, tarjetas, mosaicos, reglas, protagonistas, plan, grupos, acceso | `card` |
| Billboard | Clase `.fondo-billboard`: radial de `night` a `background` (centro en 72 % 40 %), con un velo a la izquierda (`background` → transparente al 70 %) y otro abajo, para que el texto se lea |
| La herencia | Clase `.fondo-herencia`: radial de `night` a `background` |
| Cabecera de la tarjeta del plan | Radial de `night` a `card` desde arriba a la izquierda |
| Pósters | Clase `.fondo-poster`: radial con `color-mix` de su temporada (3.2) |
| Botón «Ver clase demo» | `bg-foreground text-background` (E1) |
| «Más información» y «Entrar» del acceso | `bg-card text-foreground`; «Más información» con borde `foreground` |
| Títulos y cifras | `foreground` |
| Texto de apoyo | `muted-foreground` |
| Datos menores, rótulos, «Sin contratos», asientos ocupados | `subtle-foreground` |
| En color de temporada (E2) | `text-season-3`: «Estreno · Serie original», «incluido» y la pastilla del plan (texto y borde). `text-season-1`: el recuadro «En vivo - 11 a 15 años» (texto y borde) y «historia». `text-season-4`: «episodio» y «nivel más». T1 a T4 en su color. Panel de temporada `bg-season-N` con texto `background`. Etiquetas de los pósters `bg-season-N` con texto `background` y el contorno del número en su color |
| Ilustración | Mosaicos de «Continuar viendo» (cian, rosa, naranja, verde), avatar de Mr. Iggy (verde), barras de «La herencia», franja final y el + |
| `warning` | «Por ahora no hay grupos abiertos.» |
| `success`, `destructive` | No aparecen |

**Contraste** (calculado):
- Rosa sobre `background`: 4.87:1. Naranja: 5.98:1. Verde: 11.17:1. Cian: 11.07:1.
- `background` sobre rosa: 4.87:1.
- Rosa sobre blanco, en el código «T1» de la pestaña elegida: 3.93:1. Pasa AA como texto grande, a 30 px o más en negrita.
- **Por medir al implementar:** el texto sobre el billboard y el menú transparente. Si algo baja de AA, se reporta y no se corrige por cuenta propia (AGENTS §6).

**El color nunca va solo.** Cada color de temporada va junto a su número o su nombre: T1, «Parte 1 de 3», «Temporada 1». Los mosaicos, las barras y la franja son decoración con su texto al lado o `aria-hidden`.

### P4 · Tipografía

Lo leído va al paso más cercano de Tailwind:

| Elemento | Leí | Celular | Desde `lg` | Detalle |
| --- | --- | --- | --- | --- |
| `h1` | 68 px, 800, interlínea 1.02 | `text-4xl` | `text-7xl` (72) | `md:text-6xl`, `font-extrabold`, `leading-none`, `tracking-tight`, `text-balance`, `max-w-2xl` |
| `h2` de tramo | 48 px | `text-3xl` | `text-5xl` | `font-extrabold`, `leading-tight`, `tracking-tight`, `text-balance` |
| `h2` grandes (tiempo, episodio, protagonistas, cierre) | 62–64 px | `text-4xl` | `text-6xl` | Igual |
| `h2` del contador | 56 px | `text-4xl` | `text-6xl` | `leading-none` |
| `h2` de «La herencia» | 32 px | `text-2xl` | `text-3xl` | |
| Cita de Wittgenstein | 52 px, 500 | `text-3xl` | `text-5xl` | Alan Sans `font-medium`, `max-w-4xl` |
| «Hablar inglés.» | 88 px | `text-5xl` | `text-8xl` (96) | Alan Sans `font-extrabold` |
| Nombre en el panel | 72 px | `text-5xl` | `text-7xl` | `lang="en"` |
| Códigos T1 a T4 | 34 px | `text-2xl` | `text-3xl` (30) | Alan Sans `font-extrabold` |
| Números de los pósters | 220 px | `text-9xl` (128) | `text-cartel` | Contorno de 4 px (`.numero-contorno`), `aria-hidden` |
| Cifras de protagonistas | 84 px | `text-6xl` | `text-7xl` | |
| Precio del billboard | 22 px, 700 | `text-2xl` | `text-2xl` | |
| Precio del plan | 52 px, 800 | `text-4xl` | `text-5xl` | |
| `h3` | 20–24 px | `text-lg` | `text-xl`; reglas `text-2xl` | Alan Sans `font-bold` |
| Rótulos en mayúsculas | 11–16 px, espaciado 2–3 px | `text-xs` | `text-sm` | `font-medium uppercase tracking-widest`; el texto se guarda en minúsculas |
| Narrativa | 19–21 px | `text-lg` | `text-xl` | `leading-relaxed` |
| «Pero sin rumbo…» | 30 px, 500 | `text-xl` | `text-3xl` | |
| Dentro de tarjetas | 15–18 px | `text-base` | `text-lg` | |
| Datos menores | 13–14 px | `text-sm` | `text-sm` | |
| Preguntas | 22 px, 500 | `text-lg` | `text-xl` | |

Un solo `h1`. Cada tramo abre con su `h2`. Temporadas, grupos, protagonistas y reglas usan `h3`. El bloque de acceso usa `h2` en el HTML y aquí también, en su propia sección.

### P5 · Archivos

Un archivo nuevo existe sólo si **lo usa más de una pantalla** o **necesita el navegador**.

| Archivo | Por qué |
| --- | --- |
| `site-header.tsx`, `site-footer.tsx` | Los usan las 5 pantallas |
| `site-header-movil.tsx`, `menu-movil.tsx` | Necesitan el navegador |
| `video-youtube.tsx` | Necesita el navegador; lo reusa Clase demo |
| `components/ui/tabs.tsx` | Primitiva de shadcn. La página la compone directamente; el contenido de los 4 paneles se arma en el servidor |

**Todo lo demás vive en `page.tsx`**, con funciones locales sin exportar para lo que se repite: mosaico (5), pestaña y panel (4), póster (3), regla (4), protagonista (2), renglón del plan (5), grupo (3) y asiento (8 por grupo).

### P6 · Ilustraciones e íconos

- **Sin imágenes de escena**, como el HTML: billboard, herencia y cierre son CSS. El candidato a LCP es el `h1`, que es texto.
- **Íconos**: de `@hugeicons/core-free-icons`, ya instalado, renderizados en el servidor y `aria-hidden`. Equivalen a los del HTML:
  - Mosaicos: pantalla con reproducir, control, balón y lápiz.
  - Reglas: globo de diálogo, cronómetro, pizarrón y flechas en círculo.
  - Botones: reproducir e información.
  - Palomita.

  El nombre exacto se confirma en el paquete; no se inventa.
- **El motivo gigante del panel.** El HTML pone un «?» de 340 px al 14 % sólo en T1. Para T2 a T4 no dice nada, así que propongo **`motivo-1.svg` a `motivo-4.svg`**, nuevos y de nivel B. Van de un solo color `#0F0F0F`, con `viewBox 0 0 400 400` y trazos gruesos de esquinas redondeadas, sin texto ni animación dentro.
  - T1: el «?» del HTML.
  - T2: un pin de mapa.
  - T3: un libro abierto.
  - T4: una flecha que sube.

  Van con `next/image` (`unoptimized`, `alt=""`), arriba a la derecha y al 14 %.
- **Avatar de Mr. Iggy**: un círculo `season-3` de 18 px, como el HTML.
- Se borran los nueve `.svg` sin consumidor (sección 4).

### P7 · Movimiento: sólo en escritorio

**Dónde corre.** Todo lo de esta sección corre desde `lg` (1024 px) y sólo si no hay movimiento reducido:

```css
@media (min-width: 64rem) and (prefers-reduced-motion: no-preference) { … }
```

Lo ligado al scroll va además dentro de `@supports (animation-timeline: view())`. **En celular y tablet la página es estática.** Sólo se mueven el cambio de panel de Temporadas (un fundido de 200 ms) y el acordeón, que son respuesta a un toque. Así no se traba ni gasta batería.

**La firma: la barra que se llena.** Las barras del + del logo, las de progreso de «Continuar viendo», las cuatro de «La herencia» y la franja final se llenan. Es el lenguaje del progreso de una plataforma y el del logo a la vez, y cuenta el año: de cero a avanzar.

**Reglas:**

1. **Sólo CSS**, en `app/globals.css`, más `tw-animate-css`, que ya está instalado. Sin librerías ni JS.
2. **Sólo `transform` y `opacity`.** Desplazamientos de 16 a 48 px, escala máxima 1.05, `ease-out`, sin rebotes.
3. **El `h1` no se anima** (LCP).
4. **Mejora progresiva.** El estado inicial vive **sólo** dentro de los `@keyframes`, con `animation-fill-mode: both`. Sin soporte (Firefox), en celular o con movimiento reducido, todo se ve completo y quieto: nada empieza oculto.
5. **Nunca `overflow-hidden`** en un ancestro de algo animado con `view()`. Para recortar se usa `overflow-clip`.
6. **Sin presión falsa.** Los asientos, «Quedan N lugares» y «Quedan N de 8» no se animan (AGENTS §1).
7. **Hover y foco**, en todos los anchos: 150 ms, con `motion-reduce:transition-none`.

**Qué se mueve en cada tramo (escritorio):**

| Tramo | Movimiento | Cómo |
| --- | --- | --- |
| Menú | Se oscurece al bajar | `scroll()`, como la v7 (en todos los anchos; con movimiento reducido o sin soporte, sólido siempre) |
| Logo | **El + se arma al cargar**: cada barra entra desde su lado | `translate` de 24 px a 0 y `opacity`, 500 ms, escalón de 60 ms, una vez |
| 1 Billboard | El resplandor noche respira. El rótulo, la ficha, el precio y los botones entran escalonados; el `h1` ya está | Resplandor: capa `aria-hidden`, `scale` 1 → 1.05 y `opacity` 0.85 → 1, 12 s, ida y vuelta. Entrada: `translateY(16px)` y `opacity`, 400 ms, escalón de 80 ms por `--i` |
| 2 Tráiler | El video sube al llegar; el círculo de reproducir crece con mouse o foco | `translateY(32px)` y `opacity` en `entry`. Hover: `scale-110`, 150 ms |
| 3 Su tiempo | **Firma:** los mosaicos entran en cascada, sus barras se llenan una tras otra, el mosaico «?» llega al final y la frase entra con un fundido | Mosaicos: `translateY(24px)` y `opacity` por `--i`. Barras: `scaleX` 0 → 1 desde la izquierda, con `animation-range` desplazado por `--i`. Frase: `opacity` sola. Hover del mosaico: `-translate-y-1` |
| 4 Temporadas | La lista entra escalonada; el panel cambia con un fundido y el motivo sube | Lista: `translateY(16px)` y `opacity` por `--i`. Panel: `animate-in fade-in` de `tw-animate-css`; motivo `slide-in-from-bottom-4`, 300 ms |
| 5 Método | Los pósters entran en cascada; el número gigante va más lento que el póster (paralaje); en el post de Mr. Iggy una raya tacha «are» y aparece «is»; las reglas entran escalonadas | Pósters: `translateY(32px)` y `opacity` por `--i`. Número: `translateY(24px)` → `translateY(-24px)` en `cover`, dentro de un póster `overflow-clip`. Raya: pseudoelemento con `scaleX` 0 → 1 y luego `opacity` de «is». Hover del póster: `-translate-y-1` |
| 6 Protagonistas | Las dos filas entran desde lados opuestos | `translateX(-48px)` y `translateX(48px)`, con `opacity`, en `entry` |
| 7 La herencia | **Firma:** las cuatro barras se llenan una tras otra; luego sube «Hablar inglés.» | Barras: `scaleX` 0 → 1 por `--i`. Remate: `translateY(16px)` y `opacity` |
| 8 Plan | La tarjeta sube y sus renglones aparecen uno tras otro | `translateY(24px)` y `opacity`; renglones con `opacity` por `--i` |
| 9 Contador | Sólo un fundido de las tarjetas (regla 6) | `opacity` en `entry` |
| 10 Preguntas | El acordeón de shadcn | El suyo |
| 11 Cierre | **Firma, el final:** la franja se llena de izquierda a derecha, un color tras otro | Cada segmento `scaleX` 0 → 1 desde la izquierda, en `entry`, con `--i` |
| Footer | Nada | — |

**Clases nuevas en `globals.css`:**
- `.anima-logo`
- `.anima-resplandor`
- `.anima-escalon` (carga, con `--i`)
- `.anima-entra` (scroll, con `--i`)
- `.anima-entra-izq` y `.anima-entra-der`
- `.anima-funde`
- `.anima-llena` (con `--i`)
- `.anima-numero`
- `.anima-tacha`

Los px de desplazamiento viven ahí: son movimiento, no espaciado.

### P8 · Copy, texto por texto

Los textos de la Versión C se copian letra por letra. Donde el HTML deja marcador, el texto sale del PRD. Todo vive en `content/es/portada.ts` y `content/es/ui.ts`, nunca en JSX. Las palabras en color (E2) se guardan como partes separadas del texto, no como HTML.

**Menú** (`content/es/ui.ts`)

| Pieza | Texto | Destino |
| --- | --- | --- |
| Enlaces | «Inicio» · «Método» · «Temporadas» · «Precio» | `/es` (con `aria-current="page"`, `foreground` y `font-bold`) · `#metodo` · `#temporadas` · `#precio` (en `subtle-foreground`) |
| Acceso | «Entrar» | `"#"` |
| Botón | «Ver clase demo» | `/es/registro` (404 hasta su prompt) |
| Celular (propuesta) | «Abrir menú», «Cerrar menú», «Menú» | — |

**1 · Billboard**

| Pieza | Texto |
| --- | --- |
| Rótulo | «Estreno · Serie original» |
| `h1` | «Domina y avanza en hablar inglés, con clases en vivo en formato de serie.» |
| Ficha | Recuadro «En vivo - 11 a 15 años» · «4 temporadas» · «Grupos de 8» · recuadro «CC» (nombre accesible: «Con subtítulos») |
| Precio | «$550.00 MXN» y «al mes con IVA, congelado 12 meses.»; debajo, «Sin contratos» |
| Botones | «Ver clase demo» (ícono de reproducir) · «Más información» (ícono de información) → `#metodo` |

**2 · Tráiler**

| Pieza | Texto |
| --- | --- |
| Rótulo | «Tráiler · 2:00 min · Subtítulos en español» |
| `h2` | «Un poco de nuestra **historia**» |
| Texto | «Soy Santiago, papá como tú y no una academia de idiomas.» / «Mis hijos aprendieron inglés con este método. Mi propósito es ayudar a que tu hijo lo logre también.» |
| Botón del video | «Ver tráiler · 2:00» |
| Nombre accesible | «Reproducir tráiler: Así aprendemos inglés, 2 minutos» |
| Error | «El video no cargó. Tócalo para intentar de nuevo.» (PRD 6.2) |

**3 · Su tiempo**

| Pieza | Texto |
| --- | --- |
| `h2` | «¿A dónde se va su tiempo?» |
| Renglones | «Tienen tiempo para su serie favorita.» / «Para jugar, para el deporte, para dibujar.» / «Es fantástico.» |
| Fila | «Continuar viendo» y, a la derecha, «Su semana» |
| Mosaicos | «Su serie favorita» · «Jugar» · «El deporte» · «Dibujar» · «¿Y el resto del tiempo?». Las barras (92, 78, 60 y 45 %) son ilustración y no llevan número |
| Frase | «Pero sin rumbo, ese tiempo se va frente a una pantalla.» / «Y no sabemos cómo aprovecharlo.» |

**4 · Temporadas** (`id="temporadas"`)

| Pieza | Texto |
| --- | --- |
| `h2` | «Un año, cuatro temporadas» |
| Entrada | «Cada temporada es una historia de 12 semanas. Y termina cuando tu hijo presenta su propio proyecto.» |
| Pestañas | «T1» «Who am I?» «Se presenta y habla de sí mismo.» · «T2» «My world» «Habla de su rutina y de su mundo.» · «T3» «My stories» «Cuenta lo que hizo.» · «T4» «My future» «Hace planes.». Las no elegidas suman «Proyecto: …», como el HTML |
| Panel | «Temporada N · 12 semanas» · el nombre · «Qué logra» + el logro · «Proyecto» + «Un video de 1 minuto, “Meet me”.» / «Un tour en video por un lugar de su ciudad.» / «Una historia de 2 minutos.» / «Una presentación final con todo lo aprendido.» |
| Enlace | «Conoce las 4 temporadas →» → `"#"` |

**5 · Método** (`id="metodo"`)

| Pieza | Texto |
| --- | --- |
| `h2` | «Cada semana, un **episodio** en tres partes» |
| Entrada | «Aquí el inglés se vive por temporadas. Y no lo hacen solos. Van en grupo, con chicos y chicas de su edad.» |
| Etiquetas | «Parte 1 de 3» · «Parte 2 de 3» · «Parte 3 de 3» |
| Muestras (`lang="en"`) | Post: «Mr. Iggy», «@mr.iggy», «She <del>are</del> <ins>is</ins> my best friend #friends» · «I'm ___ from Mérida.» · «Show and tell» y «I'm Luis. I'm a gamer.» |
| Nombre accesible de cada póster (propuesta) | «Parte 1 de 3: corregir un post en inglés» · «Parte 2 de 3: completar una frase» · «Parte 3 de 3: presentarse al grupo». El número gigante es `aria-hidden` y algo tiene que decir de qué trata cada parte |
| Recuadro | «Reglas» |
| `h3` | «Lleva años de inglés. Hablarlo, todavía no.» |
| Bajada | «Por eso, cuatro reglas que no cambian:» |
| Reglas | «Ninguna clase termina sin que todos hayan hablado.» · «Explicamos los conceptos de forma divertida y ágil.» · «En clase, inglés al menos el 80 % del tiempo.» · «Equivocarse está bien. Dejar de intentar, no.» |
| Enlace | «Conoce el método completo →» → `"#"` |

**6 · Los protagonistas**

| Pieza | Texto |
| --- | --- |
| `h2` | «Los protagonistas de esta serie» |
| Fila 1 | «En escena: Estudiantes» · «60 min» · «Clases en vivo.» · «Habla en cada clase, sin excepción.» / «Un proyecto al cerrar cada temporada.» / «Practica en casa, a su ritmo.» |
| Fila 2 | «Detrás de cámaras: Padres de familia» · «30 min» · «A la semana. No necesitas saber inglés.» · «Lo ves presentar al cerrar cada temporada.» / «Sabes qué pasa cada semana.» / «Cada mes, sabes cómo va.» |

Las palomitas son íconos `aria-hidden`, no el carácter «✓».

**7 · La herencia**

| Pieza | Texto |
| --- | --- |
| `h2` | «Una herencia que abre puertas» |
| Entrada | «Alguna vez escuché esta frase:» |
| Cita (`blockquote`) | «Los límites de tu lenguaje son los límites de tu mundo». |
| Renglones | «Todos queremos dejarles algo.» / «No hablo de una casa ni de dinero.» / «Hablo de algo que nadie les puede quitar.» |
| Remate | «Hablar inglés.» |

**8 · Plan** (`id="precio"`)

| Pieza | Texto |
| --- | --- |
| `h2` | «Un solo plan, todo **incluido**» |
| Frase | «Clases en vivo, no videos grabados.» |
| Tarjeta | «Plan mensual» · «$550.00 MXN» · «al mes con IVA, congelado 12 meses» · pastilla «Menos de $50.00 MXN por clase» |
| Renglones | «Clases en vivo» → «12 al mes» · «Grupo» → «Máximo 8 estudiantes» · «Reporte mensual» → «Incluido» · «Evaluación al final de cada temporada» → «Incluido» · «Guías para practicar en casa» → «Incluido» |
| Pie | «Sin contratos: dejas de pagar cuando quieras.» |

**9 · Contador**

| Pieza | Texto |
| --- | --- |
| Rótulo | «Funciones disponibles» |
| `h2` | «Quedan 7 lugares» · «Queda 1 lugar» (propuesta) · «Quedan 0 lugares». Sin grupos: «Horarios» |
| Bajada | «Grupos de 8 personas.» |
| Leyenda | «Ocupado» · «Libre» |
| Tarjeta | `h3` «Grupo N» · días · horario · «Pantalla» · «Quedan N de 8». Los datos salen de `getLugares()`, no del HTML: el Grupo 3 dice «sábados», como el PRD |
| Sin grupos | «Por ahora no hay grupos abiertos.» (PRD 6.3) |

**10 · Preguntas** (`id="preguntas"`): `h2` «Preguntas frecuentes» y las 6 de PRD 3.2, letra por letra. Los marcadores «[Pregunta N de PRD 3.2]» del HTML se sustituyen por las reales.

**11 · Cierre y acceso**

| Pieza | Texto |
| --- | --- |
| `h2` | «Si crees que puedes hacer un poco más… vamos por un **nivel más**.» |
| `h2` del acceso | «¿Ya registraste?» |
| Línea | «Entra para ver su lugar y lo que sigue.» |
| Botón | «Entrar» → `"#"` |

**Footer** (`content/es/ui.ts`): «UnivelMas Academy»; «Sobre nosotros» con «Un programa de inglés en línea, con clases en vivo, para chicos y chicas de 11 a 15 años. Lo creó Santiago, un papá cuyos hijos aprendieron inglés con este método.»; «UnivelMas en Facebook / Instagram / YouTube»; «Método» · «Temporadas» · «Precio» · «Preguntas frecuentes» · «Aviso de privacidad» (`"#"`).

### P9 · Su tiempo (tramo 3)

- Desde `lg`, el `h2` a la izquierda y los renglones a la derecha, alineados abajo. En celular, apilados.
- **La fila** (`<ul aria-label="Su semana">`): cada mosaico es `card`, `rounded-xl`, `overflow-clip`.
  - Arriba, un área 16:9 de su color con el ícono en `background`.
  - En medio, la barra: pista `input`, relleno `foreground`, 4 px.
  - Abajo, el texto.
  - Orden de color: cian, rosa, naranja, verde, como el HTML.
- **El quinto mosaico**: borde punteado `input` de 2 px, «?» en `input` (`aria-hidden`), pista vacía y texto en `subtle-foreground`.
- **La frase**: borde izquierdo de 4 px en `foreground` con `pl-6`.

### P10 · Temporadas (tramo 4)

- **Pestañas de shadcn** (`npx shadcn@latest add tabs`, Base UI). **Justificación** (AGENTS §4): `Tabs` no está en la lista de PRD 3.1, pero es la primitiva del sistema para este patrón. Trae de fábrica el teclado (flechas, Inicio, Fin) y la semántica (`tablist`, `tab`, `tabpanel`). PRD v3.3 la suma a la lista. Arranca en T1 (`defaultValue="t1"`).
- **La pestaña** (`TabsTrigger`, `rounded-xl`, `p-5`):
  - **Sin elegir:** fondo `background` al 55 % sobre la sección `card`. El código en su color de temporada, el nombre como `h3` (`lang="en"`), el logro en `muted-foreground` y «Proyecto: …» en `subtle-foreground`.
  - **Elegida:** fondo `foreground`, nombre y logro en `background`, el código sigue en su color, se oculta «Proyecto: …» (`group-data-[selected]:hidden`) y aparece un chevron `aria-hidden`. Igual que el HTML.
- **El panel** (`TabsContent`, `rounded-2xl`, `overflow-clip`, fondo `background`):
  - Arriba, un área de `min-h-72` en `bg-season-N` con texto `background`: el rótulo, el nombre en grande y el motivo al 14 % arriba a la derecha.
  - Debajo, «Qué logra» y «Proyecto» en dos columnas que se apilan si no caben.
- Columnas `1fr / 1.5fr` desde `md`, con la lista en vertical (`orientation="vertical"`).

### P11 · Método (tramo 5)

- **Pósters** (`<ol>`): tres tarjetas 3:4, `rounded-xl`, `overflow-clip`, borde `border` y `.fondo-poster` de su temporada.
  - Arriba, la etiqueta «Parte N de 3» en `bg-season-N` con texto `background` (`rounded-sm`).
  - En medio, el número con contorno `season-N`, que se sale un poco por la derecha.
  - Abajo, la muestra en una tarjeta `card` `rounded-lg`.
- **Muestras:** Mr. Iggy con `<del>` en `subtle-foreground` e `<ins>`. El hueco de «I'm ___ from Mérida.» es una línea punteada `subtle-foreground`.
- **Reglas:** franja `card` con el recuadro «Reglas» (borde 2 px `foreground`, `aria-hidden`), el `h3` y la bajada. Debajo, 4 tarjetas `card` `rounded-2xl` con ícono y texto.

### P12 · Responsive: estructura en cada ancho

| Tramo | 375 (celular) | 768 (tablet) | 1440 (escritorio, = HTML) |
| --- | --- | --- | --- |
| Menú | Marca, «Ver clase demo» chico y ≡. El Dialog lleva Inicio, Método, Temporadas, Precio y «Entrar» | Igual que celular | Enlaces, «Entrar» y botón |
| 1 Billboard | Todo apilado a la izquierda; la ficha en dos renglones; botones a ancho completo, uno sobre otro (PRD 3.1). El resplandor se centra arriba | Botones lado a lado | `min-h-[85svh]`, texto en `max-w-2xl`, resplandor a la derecha |
| 2 Tráiler | Centrado; video a todo el ancho, `rounded-2xl`; círculo de 56 px y su texto abajo | Círculo de 72 px | Círculo de 84 px, `rounded-4xl` |
| 3 Su tiempo | `h2` y renglones apilados. **La fila se desliza con el dedo**: mosaicos al 60 % del ancho, `snap-x` | Mosaicos al 30 % | 5 columnas |
| 4 Temporadas | **Pestañas en una fila deslizable** arriba (código y nombre; sin logro ni proyecto) y el panel debajo, a todo el ancho | Lista vertical y panel en dos columnas | Igual |
| 5 Método | **Pósters en una fila deslizable** (al 75 %); la franja de reglas apilada; reglas en 1 columna | Pósters en 3 columnas; reglas en 2 | Reglas en 4 |
| 6 Protagonistas | Cada fila apilada: `h3`, cifra, frase y lista; `rounded-3xl`, `p-6` | Dos columnas dentro de cada fila | `rounded-[3rem]`, `px-12 py-9` |
| 7 Herencia | `py-16`; cita en `text-3xl`; barras de 40 px | — | `py-32`; barras de 56 px |
| 8 Plan | `h2` arriba y tarjeta a todo el ancho | Igual | Dos columnas: texto y tarjeta (`max-w-lg`) |
| 9 Contador | Leyenda bajo el `h2`; tarjetas apiladas | 3 columnas | 3 columnas, leyenda a la derecha |
| 10 Preguntas | A todo el ancho | — | — |
| 11 Cierre | Frase en `text-4xl`; acceso apilado, «Entrar» a ancho completo | Acceso en un renglón | — |
| Footer | Apilado | — | — |

**Las filas deslizables** (Su tiempo, pósters y pestañas) llevan `overflow-x-auto`, `snap-x snap-mandatory` y `overscroll-x-contain`, sin flechas ni JS. Su tiempo y los pósters son enfocables (`tabIndex={0}`, `aria-label`) para moverse con el teclado. Ningún ancho provoca scroll horizontal de la página.

### P13 · Interacción y accesibilidad

- Foco visible con `ring` en todos los controles. El video del tráiler conserva el contorno blanco del HTML y suma el anillo de foco.
- Skip-link a `main id="contenido"`.
- Landmarks: `header`, `nav aria-label="Principal"`, `main` y `footer` con `nav aria-label="Pie"`. Cada tramo es `<section aria-labelledby>` a su `h2`.
- **Orden de tabulación:**
  1. Skip-link y marca.
  2. Inicio, Método, Temporadas, Precio, «Entrar» y «Ver clase demo».
  3. Los dos botones del billboard.
  4. El tráiler.
  5. La fila de Su tiempo.
  6. Las pestañas (una sola parada; las flechas pasan de una a otra) y el panel.
  7. «Conoce las 4 temporadas», la fila de pósters y «Conoce el método completo».
  8. Las preguntas, «Entrar» del acceso y el footer.
- **Pestañas:** la elegida se comunica por `aria-selected` y por la forma (fondo claro y chevron), no sólo por color.
- **Botones:**
  - «Ver clase demo»: `Link` con `buttonVariants()` y `bg-foreground text-background hover:bg-foreground/90`, `h-14 px-6 rounded-md`. En el menú, `h-10 px-4`.
  - «Más información»: `bg-card`, borde `foreground`.
  - Todo objetivo táctil mide al menos 44 px.
- **Acordeón:** el de shadcn, con la primera abierta (`defaultValue`) y varias abiertas a la vez. Ícono + / −.
- Las palabras en color siguen siendo texto normal dentro de su título: el lector de pantalla lee la frase completa.

### P14 · Contador (tramo 9)

- **Encabezado:** a la izquierda el rótulo, el `h2` y la bajada; a la derecha, desde `md`, la leyenda (asiento ocupado `subtle-foreground`, libre `foreground`).
- **Tres tarjetas** `card`, `rounded-2xl`, `p-6`:
  - Arriba, el `h3` y los días a la izquierda, y el horario a la derecha en una pastilla con borde `foreground` (`rounded-sm`).
  - En medio, `aria-hidden`, la «pantalla»: un arco de 3 px en `subtle-foreground` con el rótulo «Pantalla» en `muted-foreground`. Debajo, los 8 asientos en una rejilla de 4 × 2, de `size-7` con `rounded-t-md rounded-b-sm`.
  - Abajo, centrado y en `font-bold`, «Quedan N de 8».
- **Sólo neutros** (criterio 5). Primero los ocupados y al final los libres.
- **Variantes explícitas:** `{ tipo: "con-grupos"; grupos; total } | { tipo: "sin-grupos" }`.
- **0 lugares:** «Quedan 0 lugares», todos los asientos ocupados y «Quedan 0 de 8». Los botones siguen en «Ver clase demo» (PRD 6.3).
- **Sin grupos:** sin rótulo, `h2` «Horarios», sin leyenda ni tarjetas, y un `Alert` con borde y texto `warning`: «Por ahora no hay grupos abiertos.».

### P15 · Datos: se ven aunque no haya Supabase

- **`getLugares()` deja de lanzar error en producción.** Devuelve los datos de PRD 3.4 en desarrollo y en el build, para que los lugares, los grupos y los asientos se vean en `npm run dev`, en `npm run start` y en el deploy preview de Netlify. El total se calcula; nunca se escribe a mano.
- El comentario del archivo dice por qué: «Datos de prueba hasta que el prompt de Registro conecte Supabase. La Portada no se publica antes de Registro».
- **El cambio de origen** es el hueco H1 y lo cierra el prompt de Registro, que sólo cambia el cuerpo de la función.

### P16 · Selector de estados (sólo en desarrollo)

Igual que en la v7: `?estado=con-datos` (por defecto), `cero-lugares`, `sin-grupos` y `video-error`, detrás de `process.env.NODE_ENV === "development"`. No existe en el build de producción.

### P17 · Footer

Igual que el HTML: sobre `background`, separado por una línea `card` y en una columna alineada a la izquierda.
- **Marca:** el + a 16 px y «UnivelMas Academy» en `text-sm subtle-foreground`.
- **Sobre nosotros:** el título en `text-sm font-medium` y el texto en `text-sm muted-foreground`, `max-w-md`.
- **Redes:** Facebook, Instagram y YouTube, en SVG en línea de Simple Icons en `muted-foreground`, con área de 44 × 44 y `"#"`.
- **Enlaces:** en `text-sm subtle-foreground`, de 44 px de alto cada uno.

### P18 · Lo que aún no tiene destino (visible, con `"#"`)

- Llevan `"#"`: «Entrar» (menú, Dialog y acceso), «Conoce las 4 temporadas», «Conoce el método completo», «Aviso de privacidad» y las tres redes.
- «Ver clase demo» lleva a `/es/registro`, que cae en el 404 hasta su prompt.
- El tráiler se ve con su miniatura y su botón; sin ID de YouTube, al tocarlo muestra el aviso de error del PRD.
- Nada se oculta.

### P19 · SEO

Sin cambios: la metadata y el JSON-LD de `prompts/seo.md`. La descripción usa el `h1` nuevo (E3). Se indexa. Un solo `h1`.

## 6. Huecos y decisiones

### Decisiones de Santiago (9 dic 2026)

- La Versión C se replica tal cual. Las excepciones E1 a E8 quedan aprobadas y registradas en PRD v3.3 (3.4).
- Del UI kit sólo los colores; lo demás, de shadcn y Tailwind (3.3). Queda en AGENTS §0, §4 y §5.
- Animaciones en escritorio; en celular, estructura propia y página estática (P7 y P12).
- Los lugares se ven aunque no haya Supabase (P15).

### Decisiones de la v7 que siguen vigentes

- Preguntas frecuentes en la Portada.
- Temporadas y Método en el menú.
- Facebook, Instagram y YouTube en el footer.
- La narrativa sale de los guiones.
- No crear componentes de más.
- Supabase entra con Registro.
- Redes con `"#"`.
- El PRD es una guía.
- Patrones de streaming, nunca marca.
- «Entrar» en el menú.
- Bloque de acceso con texto general.
- Nada se oculta.
- Presupuesto de JS propio.
- Los ajustes de accesibilidad de la v7.

### Huecos

| # | Hueco | Quién lo cierra | Mientras tanto |
| --- | --- | --- | --- |
| H1 | Lugares reales | Prompt de Registro (Supabase) | Datos de PRD 3.4 en todos los entornos (P15) |
| H2 | Direcciones de las redes | Santiago | `"#"` |
| H3 | ID de YouTube del tráiler | Santiago | Miniatura; al tocarla, el aviso de error |
| H4 | Valores provisionales de PRD 3.3 | Santiago | El provisional |
| H6 | Fotos | Santiago; de alumnos, sólo con permiso por escrito | Sin fotos, como el HTML |
| H7 | Pantallas Método y Temporadas | Santiago, después del recorrido | `"#"` |
| H8 | Imagen de Mr. Iggy | Santiago | Círculo verde, como el HTML |
| H11 | Destino de «Entrar» y del aviso | Prompts de sesión y de Registro | `"#"` |
| H12 | Motivos de T2 a T4 | Santiago | Los de P6 |

## 7. Archivos que cambian

| Archivo | Cambio |
| --- | --- |
| `app/[locale]/page.tsx` | Se reescribe: 11 tramos con funciones locales |
| `app/globals.css` | `--text-cartel`; `.fondo-billboard`, `.fondo-herencia` y `.fondo-poster`; animaciones de P7; salen las de la v7 sin consumidor; comentario de radios |
| `components/sections/site-header.tsx` | Marca con el +, «Inicio» y botón blanco |
| `components/sections/menu-movil.tsx` | Suma «Inicio» |
| `components/sections/site-footer.tsx` | Estructura de P17 |
| `components/sections/video-youtube.tsx` | Miniatura de P8 y P12 |
| `components/ui/tabs.tsx` | Nuevo, por la CLI de shadcn |
| `lib/lugares.ts` | Datos de prueba en todos los entornos (P15) |
| `content/es/portada.ts`, `content/types.ts`, `content/es/ui.ts` | Copy de P8 |
| `public/ilustraciones/motivo-1.svg` … `motivo-4.svg` | Nuevos |
| `public/ilustraciones/` (nueve `.svg`) | Se borran (sección 4) |
| `package.json` | Versión `0.1.0` |

Ya actualizados junto con este prompt: `docs/prd-ejecutable.md` (v3.3) y `AGENTS.md` (§0, §4 y §5).

## 8. Requisitos de implementación y seguridad

- Antes de escribir código, leer en `node_modules/next/dist/docs/01-app/` las guías de `Link`, `Image` (SVG), CSS y Server y Client Components.
- **No se copia código del HTML.** Se lee su estructura y se reimplementa con React, Tailwind y shadcn, siguiendo las skills. Ni estilos en línea, ni clases, ni SVG de íconos.
- Server Components por defecto. `'use client'` sólo en `video-youtube.tsx`, `site-header-movil.tsx`, `menu-movil.tsx`, `error.tsx` y las primitivas de shadcn.
- Ningún componente llama a un servicio desde el navegador. TypeScript estricto, sin `any`. El copy no vive en JSX.
- **En los componentes no hay hex ni medidas fuera de la escala.** Excepciones declaradas:
  - `min-h-[85svh]`, `rounded-[3rem]` y `aspect-[3/4]`.
  - El grosor de bordes y trazos.
  - Los px de movimiento en `globals.css`.
- Los `.svg` de `public/` no llevan `<script>`, enlaces ni recursos externos.
- El iframe de YouTube no se monta antes de tocarlo.
- Sin librerías de animación. Sin marca de terceros.
- **Datos de menores y bancarios:** la Portada no muestra ni pide ninguno.
- **Presupuesto** (AGENTS §11): JS propio de `/es` < 30 KB comprimido, medido en el navegador con `next start` (suma de `encodedBodySize` de los `.js`). La v7 medía ~22.5 KB; `Tabs` suma. **Si pasa de 30 KB, se reporta antes de cambiar nada.**

## 9. Criterios de aceptación

**Del PRD v3.3 (Pantalla 1):**

1. En un celular la promesa y el precio «$550.00 MXN al mes con IVA, congelado 12 meses» se ven sin bajar.
2. La suma de los lugares de los 3 horarios es igual al total del contador (1 + 3 + 3 = 7).
3. La única acción principal es «Ver clase demo», en blanco, y lleva a Registro; puede repetirse en el menú.
4. No aparece precio tachado, precio «regular», descuento ni pago anual.
5. El contador no usa rojo ni verde.

**Agregados por este prompt:**

6. A 1440 px, la página coincide con `design/portada-version-c.html` tramo por tramo: orden, composición, jerarquía, textos y color de cada pieza (P1, P3 y P8). Las únicas diferencias son las de P1 (menú fijo), P6 (motivos), P8 (datos de `getLugares()` y preguntas reales) y P13.
7. Los colores de temporada en texto aparecen sólo en las piezas de E2; `success` y `destructive` no aparecen.
8. «Sin contratos» se ve bajo el precio; «CENNI B2» no aparece en la Portada.
9. Con `?estado=cero-lugares`: «Quedan 0 lugares», los 24 asientos ocupados y los botones siguen en «Ver clase demo».
10. Con `?estado=sin-grupos`: «Por ahora no hay grupos abiertos.» en ámbar, sin tarjetas ni leyenda.
11. Con `?estado=video-error`: «El video no cargó. Tócalo para intentar de nuevo.» y lo demás no cambia.
12. Al cargar no hay `<iframe>` ni peticiones a YouTube.
13. Las pestañas arrancan en T1, cambian con clic, toque y flechas, y la elegida se distingue por forma, no sólo por color.
14. Los 4 paneles muestran su rótulo, nombre, logro, proyecto y color.
15. Las frases en inglés de los pósters son texto seleccionable con `lang="en"`.
16. La primera pregunta empieza abierta; las 6 son las de PRD 3.2, letra por letra.
17. Método, Temporadas y Precio llevan a su sección sin quedar tapadas por el menú.
18. A 375 px: botones del billboard a ancho completo; Su tiempo, los pósters y las pestañas se deslizan con el dedo; no hay scroll horizontal de la página.
19. A 768 px, cada tramo sigue la columna de tablet de P12.
20. En celular, el menú abre un Dialog con Inicio, los 3 enlaces y «Entrar»; el foco queda dentro y regresa a ≡ al cerrar.
21. En escritorio (Chrome), cada tramo tiene el movimiento de P7; el `h1`, los asientos y los números del contador no se mueven.
22. En celular, con `prefers-reduced-motion: reduce` y en Firefox, todo se ve completo y quieto desde que carga; nada queda transparente ni desplazado.
23. Con `npm run build && npm run start`, el contador muestra «Quedan 7 lugares» y los tres grupos (P15).
24. Se ven, con `href="#"`: «Entrar» (menú, Dialog y acceso), los dos «Conoce…», «Aviso de privacidad» y las redes.
25. Fuera de `tabs.tsx`, este prompt no crea componentes nuevos.
26. En los componentes no hay hex ni radios en crudo, salvo `rounded-[3rem]`.
27. En el build de producción, `?estado=` no cambia nada y el texto del selector no aparece en `.next/`.
28. El JS propio de `/es` pesa menos de 30 KB comprimido.
29. Todo objetivo táctil mide al menos 44 px; un solo `h1`.
30. No queda ninguna referencia a los nueve `.svg` borrados.

## 10. Checks y pasos de prueba

1. `npm run typecheck` y `npm run lint`. Se reporta la salida exacta.
2. `npm run dev` y abrir `http://localhost:3000/es`.
3. Capturas a 375, 768 y 1440 de `?estado=con-datos`, `cero-lugares`, `sin-grupos` y `video-error`, más una por cada pestaña de Temporadas.
4. Abrir `design/portada-version-c.html` en el navegador a 1440 y compararlo con la captura, tramo por tramo (criterio 6).
5. A 375 × 667, comprobar el criterio 1 sin hacer scroll.
6. Recorrer la página sólo con teclado, con el orden de P13.
7. En Chrome a 1440, bajar despacio y revisar cada movimiento de P7. Luego a 375, con movimiento reducido y en Firefox (criterios 21 y 22).
8. Medir el contraste del texto sobre el billboard y del menú transparente.
9. Correr estas búsquedas:
   - `grep -rnE "#[0-9a-fA-F]{3,6}\b" app/\[locale\] components/sections` (ningún hex).
   - `grep -rnE "rounded-\[" app components/sections` (sólo `3rem`).
   - `grep -rnE "billboard.svg|tiempo.svg|puerta.svg|cierre.svg|temporada-[1-4].svg|iggy.svg" app components content` (criterio 30).
10. Correr `web-design-guidelines` sobre los archivos nuevos y modificados.
11. Al final, una sola vez: `npm run build && npm run start`. Comprobar el criterio 23, medir el JS y buscar el texto del selector en `.next/`.
12. Repasar los 30 criterios en tres cubetas: cumple · no cumple · no verificable.
13. **Registrar el resultado** en una sección final `## 11. Resultado de la ejecución v8`, con la fecha, la salida exacta de los checks, el JS medido y los criterios en tres listas. **Es temporal:** al escribir la v9, lo que encontró pasa a las secciones 1 a 10 y la sección 11 se borra.

## 11. Resultado de la ejecución v8

**Fecha:** 9 dic 2026. **Temporal:** al escribir la v9, lo que encontró pasa a las secciones 1 a 10 y esta sección se borra.

**Checks**
- `npm run typecheck`: sin errores (`tsc --noEmit`, salida vacía).
- `npm run lint`: sin errores (`eslint .`, salida vacía).
- `npm run build`: compila; `/es` sale como SSG.
- Búsquedas de la sección 10: ningún hex en `app/[locale]` ni `components/sections`; un solo radio arbitrario (`rounded-[3rem]`); ninguna referencia a los nueve `.svg` borrados; `components/` sólo suma `ui/tabs.tsx`.
- `web-design-guidelines`: se aplicaron tres ajustes (apóstrofo tipográfico en «I’m», `translate="no"` en la marca y `touch-action: manipulation`). Queda una nota: la luz del billboard respira en bucle de 12 s sin control de pausa; es decorativa, sólo en escritorio, y se detiene con movimiento reducido.

**Ajustes durante la ejecución**
- `buttonVariants({ className })` no fusiona clases: los botones blancos se arman con `cn(buttonVariants(), …)`.
- Las filas deslizables llevan `scroll-px-6` para que el `snap` no las pegue al borde.
- `npx shadcn add tabs` importó `cn` de un paquete `cn`: se cambió a `@/lib/utils` y se desinstaló el paquete. `button.tsx` no se tocó.
- **Diferencia con P10:** las pestañas usan orientación horizontal en todos los anchos (flechas izquierda y derecha), porque la orientación no puede cambiar por ancho sin JS. En escritorio la lista se ve vertical.
- **Diferencia con P10:** el nombre de la temporada dentro de la pestaña es `<span>`, no `h3`: un botón sólo admite contenido de frase. El `h3` está en el panel.
- **Diferencia con el HTML:** «Entrar» del bloque de acceso va sobre `background`, no sobre `card`: en el HTML el botón tiene el mismo color que su tarjeta y no se distingue.

**JS medido** (`next start`, Chrome, suma de `encodedBodySize` de los `.js` de `/es`): total 174.2 KB. El JS propio no se puede separar exacto: los chunks propios mezclan nuestro código con Base UI (Tabs, Accordion) y el menú.
- Seguro propio: 15.9 KB (pestañas, acordeón y video) + 3.5 + 1.3 + 0.2 KB.
- Compartido con el panel del menú (Base UI): 12.7 KB, que el navegador baja al cargar.
- **Estimado: entre 21 y 34 KB.** Puede pasar de 30 KB. Se reporta sin cambiar nada, como pide la sección 8.

**Criterios**

*Cumple:* 2, 4, 5, 6 (cotejo visual a 1440 con capturas), 7, 8, 9, 10, 11, 12, 13 (clic; flechas por la primitiva), 14, 15, 16, 17, 18 (capturas a 375), 19 (captura a 768), 21 (Chrome: barras que se llenan a media página, entradas y panel), 22 (capturas con movimiento reducido), 23, 24, 25, 26, 27, 29, 30.

*No verificable aquí:* 1 (la captura a 375 × 667 muestra promesa y precio arriba, pero falta confirmarlo en un celular real), 3 (sin Registro, «Ver clase demo» cae en el 404), 20 (Dialog del menú con teclado), 22 en Firefox, 28 (ver «JS medido»).

*No cumple:* ninguno confirmado.
