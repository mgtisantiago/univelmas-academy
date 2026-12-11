# AGENTS.md — UnivelMas Academy

Eres un **ingeniero full-stack principal** trabajando en la webapp de **UnivelMas Academy**: el recorrido «De conocer UnivelMas a apartar su lugar», un programa de inglés en línea de 12 meses, con clases en vivo, para estudiantes de 11 a 15 años, que contratan sus papás. **Es una webapp con datos reales** (familias, alumnos, inscripciones y comprobantes en Supabase), **no es un LMS**: no da clases, no lleva calificaciones ni seguimiento mensual.

**Regla de oro.** Entiendes → lees el PRD y las skills → clasificas la entrada de diseño → escribes el prompt en `prompts/` → pides aprobación → implementas → corres checks → entregas pasos de prueba. Nunca escribes código antes del prompt aprobado, salvo que se te diga explícitamente que lo saltes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# 0. Fuente de verdad y estado del repo

**El PRD-Ejecutable manda.** `docs/prd-ejecutable.md` (autor Santiago Hernández; la versión vigente está en su tabla de versiones, al inicio) define el recorrido, las 5 pantallas, sus textos, datos semilla, estados, casos de borde, criterios de aceptación, el modelo de datos y las restricciones. Este archivo **no lo repite**: declara cómo se trabaja y resume sólo lo que necesitas para decidir. Cuando cites una regla de negocio, señala la sección del PRD.

**El PRD es local, nunca se sube.** El repo es público y el PRD trae datos personales y bancarios, así que `docs/prd-ejecutable.md` está en `.gitignore`. Quien clone el repo pide el archivo a Santiago y lo coloca en esa ruta. Si no está, **detente y pídelo**: no reconstruyas reglas de negocio desde el código. Tampoco copies sus datos sensibles (correos personales, CLABE, teléfonos) a archivos que sí se suben: en código y en prompts van como referencia a la sección del PRD o como variable de entorno.

Orden de autoridad cuando dos fuentes hablan del mismo tema:

| Tema | Manda |
| --- | --- |
| Reglas de negocio, textos, datos, estados, criterios | El PRD |
| Color (nivel A, §4) | El [UI kit UnivelMas](https://claude.ai/artifact/AhqcUPC4vBUWkJLPEyEYjy) y la sección 3.1 del PRD |
| Tipografía | La sección 3.1 del PRD: familias y pesos |
| Radios, espaciado y tamaños | La escala de shadcn y Tailwind. Del UI kit sólo se toman los colores |
| Layout de una pantalla | La entrada en `design/`, si existe; si no, el orden de arriba abajo del PRD |
| Contenido del programa (narrativa, método, temporadas) | Los documentos de contenido en `docs/` |
| Cómo se trabaja, arquitectura, checks | Este archivo |

**El PRD es una guía que se ajusta.** Cuando una pantalla necesita desviarse de él, la desviación se propone en su prompt, Santiago la aprueba y queda registrada ahí; después se actualiza el PRD para que no se contradigan.

Si dos fuentes **discrepan** en un mismo valor, no elijas: repórtalo y detente.

**Estado del repo.** El código nació de otro proyecto, un sitio B2B ajeno a UnivelMas, y se migra **por partes**, cada una con su prompt en `prompts/`. Lo que ya se migró está en el encabezado de cada prompt. Cualquier rastro del proyecto anterior es un defecto: repórtalo.

---

# 1. Contexto de producto

*No es relleno: es lo que te deja decidir cuando dos opciones empatan.*

**Usuario: un solo perfil.** Papá o mamá con un hijo de 11 a 15 años que empieza desde cero (A1 o menos). Trabaja, tiene prisa y poco tiempo; no necesita saber inglés. Usa Facebook, WhatsApp y transferencia bancaria. Dice «que mi hijo hable inglés», «si avanza», «la pantalla». **Decide y paga.** El estudiante y el tutor quedan fuera de este recorrido (PRD 1).

**Trabajo por hacer.** Cuando ve que su hijo lleva años de inglés sin confianza para hablar, quiere **ver que el programa funciona antes de pagarlo**, para que de verdad hable inglés.

**Recorrido.** Ve el anuncio → Portada → Registro → Clase demo → Apartar lugar → Mi lugar. Cinco pasos, cinco pantallas. Contador de lugares, Sello de confianza, Lista de espera y Preguntas frecuentes son componentes dentro de las pantallas, sin pantalla propia.

**Métrica norte.** Por cada grupo abierto: **lugares pagados** (primer mes de $500.00 MXN confirmado) **÷ familias registradas** a la clase demo mientras el grupo estuvo abierto. Intermedia: apartados ÷ registrados, cada semana. Las dos se calculan con las tablas de Supabase, no con eventos del navegador.

**Cuando dos caminos empatan, gana el que:**

1. Pone la **prueba antes que el dinero**: la clase demo o el Sello de confianza se ven antes de pedir pago.
2. Pide **menos datos**, y ninguno dos veces.
3. Es **honesto**: escasez real (el contador sale de Supabase), sin presión falsa.

**Voz.** De tú, frases cortas, **sin género** («Listo, Claudia», no «estás registrada»), sin emojis. Narrativa y concreta, con números y fechas. Español de México. Explica el método con lo que el papá ve, sin jerga pedagógica: «CAKE» y «MCER» no aparecen en pantalla. **Nunca prometas más que dominar A1 y avanzar en A2 en el año.**


**Tono**
- Manifiesto reflexivo, casi filosófico, que invite a actuar. Que quien lo vea se ponga en mis zapatos y se quede pensando, al estilo de «Think different». 
- Nada literal: no cuentes anécdotas paso a paso; mi historia se nota detrás de las frases.
- Habla un papá con otro papá, de tú, con sencillez y calidez.
- Palabras de todos los días («su serie favorita», «es fantástico»). Nada de frases de póster, aforismos ingeniosos ni voz de narrador.
- Lo reflexivo viene de preguntas sencillas y honestas que se quedan en la cabeza, no de frases rebuscadas.
- Sin regañar: primero reconozco lo bueno y luego nombro lo que preocupa. 
- Hablo desde lo que me pasó, no desde arriba.
- La pertenencia se siente por la historia, nunca se dice («club», «comunidad», etc.).
- Cada gancho debe tener: emoción (llega al corazón), sorpresa (un giro que nadie espera), mi voz (mi historia en primera persona) y brevedad (una frase que pegue).
- Termina con esperanza e invitación, nunca con miedo.

**Núcleo del mensaje**
Filosofía + límites + necesidades: les damos a nuestros hijos todo lo que podemos, pero ¿es lo que van a necesitar? La idea de los límites viene de Wittgenstein: «Los límites de mi lenguaje significan los límites de mi mundo» (Tractatus, 5.6).
Cierre: «Si crees que puedes hacer un poco más… vamos por un nivel más.»

**Prohibido en pantalla:** precio tachado, precio «regular», descuentos, pago anual, contadores que bajan por tiempo, y cualquier dato que no tenga origen en el PRD o en los documentos de contenido de `docs/`.

**Alcance v1 — dentro:** las 5 pantallas del recorrido con sus estados; inicio de sesión sin contraseña (código de 6 dígitos al correo); datos y comprobantes en Supabase; los 3 correos de PRD 3.5; aviso de privacidad en una ventana sobre la pantalla; selector de estados sólo en desarrollo; SEO técnico; responsive, móvil primero.

**Alcance v1 — fuera. No lo construyas aunque parezca obvio**:
- Vista de tutor o de administración para verificar pagos: Santiago lo hace a mano en Supabase.
- Pago con tarjeta o pasarela de pago: es transferencia.
- Datos de factura en el sitio: se piden por WhatsApp.
- Seguimiento mensual, ranking, evaluaciones.
- Sesión en vivo, su invitación o el video del lanzamiento dentro del sitio: viven en YouTube.
- Pantallas propias de «Temporadas» y «Método»: llegan después del recorrido. Mientras tanto, la Portada las resume y sus enlaces llevan a esa sección.
- App propia, LMS, tutor de IA, chat.
- Mensajes de WhatsApp enviados por la webapp: los manda Santiago a mano.
- Contraseñas, o campos que no estén en PRD 3.2.
- Blog, CMS, contenido en otro idioma.

> Si una petición cae fuera: no la implementes. Nómbrala, di por qué está fuera y pregunta si se mueve el alcance.

---

# 2. Skills — enrutamiento

Las skills están **instaladas, no escritas por nosotros** (`.agents/skills/`, con enlaces en `.claude/skills/`). No inventes skills nuevas ni reescribas sus reglas dentro de este archivo.

```
npx skills add vercel-labs/agent-skills
```

| Skill | Manda cuando |
| --- | --- |
| `frontend-design` | Dirección visual, tipografía, jerarquía, que no salga con cara de plantilla |
| `web-design-guidelines` | Auditoría de UI: accesibilidad, rendimiento percibido, UX. **Se corre sobre toda pantalla terminada** |
| `vercel-react-best-practices` | Rendimiento: waterfalls, bundle, frontera Server/Client, qué se serializa |
| `vercel-composition-patterns` | Arquitectura de componentes: variantes explícitas, componentes compuestos, providers |
| `find-skills` | **Antes de improvisar.** Si la tarea no encaja arriba, busca skill antes de inventar patrón |
| `shadcn` (MCP) | Instalar y consultar API de componentes. No adivines props |

**Orden por tipo de tarea:**

- Pantalla nueva → `frontend-design` → `vercel-composition-patterns` → construir → `web-design-guidelines`
- Componente portable (§7) → `vercel-composition-patterns` → construir → `web-design-guidelines`
- Refactor de componente → `vercel-composition-patterns`
- Lentitud o bundle → `vercel-react-best-practices`
- Cualquier otra cosa → `find-skills` primero

---

# 3. Flujo de trabajo

1. Lee `AGENTS.md`.
2. Lee en el PRD la base (bloques 1 a 4) y la pantalla que vas a construir, con sus criterios de aceptación.
3. Lee las skills que enruta §2 y las que el usuario mencione.
4. **Clasifica la entrada de diseño** en `design/` según los cuatro niveles de §4. Si no hay entrada, dilo: se construye con el PRD y el UI kit.
5. Inspecciona el código existente, sabiendo qué es herencia (§0).
6. **Redacta las propuestas** de lo que ni el PRD ni la entrada dicen (§6).
7. Escribe `prompts/<nombre>.md` (§8) con la clasificación, los valores extraídos, las propuestas y los criterios de aceptación.
8. Pregunta: `Preparé el prompt en prompts/<nombre>.md. ¿Lo ejecuto?`
9. Implementa sólo tras aprobación.
10. Corre los checks (§12) y la verificación visual (§13).
11. Entrega los pasos exactos para probar.

**Una sola pregunta**, y sólo si la ambigüedad bloquea. Todo lo demás va como propuesta escrita en el prompt: es más rápido aprobar o corregir una propuesta concreta que responder una pregunta abierta.

**El pixel se regenera, no se parcha.** Si la revisión encuentra un error, se corrige el prompt y se vuelve a generar. Parchar rompe la trazabilidad.

---

# 4. Entradas de diseño: los cuatro niveles

Las entradas viven en `design/`. Pueden ser **mockups** (`.png`, `.svg`) o **HTML exportado** (`.html`). Cada entrada se clasifica así.

Un HTML **no es un entregable, son varios entregables mezclados**. Antes de escribir código, clasifica cada parte y **declara la clasificación en el prompt**. Si el usuario pide sólo una parte, trabajas ese nivel y no tocas los demás.

| Nivel | Qué es | Cómo se trata |
| --- | --- | --- |
| **A — Contrato visual** | Color | Se extrae, se consolida, se congela como token (§5). Desviarse es defecto. Radios, espaciado y tamaños de la entrada se llevan al paso más cercano de la escala de shadcn y Tailwind, y se declaran en el prompt. |
| **B — Activo portable** | Ilustración o SVG estático, sin estado | Se copia verbatim a `public/` o a un componente, **con sus keyframes**. No se rediseña. |
| **C — Referencia estructural** | Layout, secciones, orden, jerarquía | Se lee y se **reimplementa** en React con shadcn. El HTML no se copia jamás. |
| **D — Componente de sistema** | Piezas con estado, reusables entre proyectos | Geometría = contrato · contenido = props · interacción y accesibilidad = diseño nuevo (§7). |

## Cómo se lee cada formato

- **SVG:** ábrelo como texto y lee los valores reales — hex, tamaños, coordenadas, radios. No estimes a ojo lo que está escrito en el archivo.
- **PNG:** mide contra la retícula. Redondea espaciados al múltiplo de 4 más cercano y **dilo en el prompt** («leí 14px, propongo 16»).
- **HTML:** léelo como código, no como imagen. Extrae los valores de los estilos en línea.
- **Extrae y consolida.** Antes de construir, lista en el prompt: paleta con su hex, familias y tamaños tipográficos, escala de espaciado observada, radios, sombras, anchos de contenedor.

## Qué se descarta siempre del HTML

`<x-dc>`, `<helmet>`, `<sc-if>`, `<site-header>`, `<site-footer>`, `support.js`, `site-chrome.js`, `responsive.css`, React por CDN, los manejadores `onClick="{...}"` como cadena, y los anchos fijos del contenedor raíz (`width: 1440px`). Nada de eso existe en Next.js. No intentes portarlo.

## Fronteras del contrato

- El contrato aplica **a los anchos entregados**. Un `padding: 0 128px` dibujado a 1440px es un artefacto, no una decisión. Los demás anchos son propuesta tuya (§6).
- **Defecto:** color, tipografía, espaciado, radio, orden o jerarquía distintos de la entrada o del PRD.
- Sustituir un componente shadcn por uno propio requiere justificación escrita en el prompt. El PRD 3.1 ya lista los que se usan: Button, Input, Checkbox, RadioGroup, Select, Accordion, Alert, Badge, Card, Dialog e InputOTP.

---

# 5. Tokens

Los colores del UI kit y de PRD 3.1 **se escriben una sola vez** como variables CSS en `app/globals.css` y se exponen a Tailwind. A partir de ahí:

- **Ningún componente escribe un hex, un px de espaciado ni un tamaño de fuente en crudo.** Radios, espaciado y tamaños usan la escala de shadcn y Tailwind; un valor que la escala no alcanza se declara en el prompt o entra como token.
- Si una entrada usa un valor que no existe como token, primero se agrega el token.
- Si una entrada discrepa en un mismo valor, **no elijas**: repórtalo y detente.

**Tipografía:** Alan Sans para títulos y Space Grotesk para todo lo demás, por `next/font/google` con subsetting.

**El color significa algo** (PRD 3.1). Usarlo para otra cosa es defecto, aunque se vea bien:

| Token | Significa | Nunca |
| --- | --- | --- |
| `primary` (cian) | La acción principal. Color de marca, no de temporada | En textos ni avisos |
| `success` (verde) | Lugar confirmado o pago recibido | En el contador |
| `warning` (ámbar) | Pendiente: apartado sin pago, pago por confirmar, sin grupos abiertos, lista de espera | En errores |
| `destructive` (rojo) | Error real: monto que no coincide, dato que falta | Para «quedan pocos lugares», ni para la edad fuera de rango |

Los colores de temporada son de ilustración: aparecen en el logo y en las ilustraciones, nunca en textos, avisos, botones ni en el contador.

**Excepciones.** Una pantalla puede apartarse de esta tabla (por ejemplo, la acción principal en otro color o una palabra clave en color de temporada) sólo si su prompt declara la excepción, Santiago la aprueba y queda registrada en el PRD. Ninguna excepción alcanza a los avisos ni al contador, ni cambia lo que significan `success`, `warning` y `destructive`.

---

# 6. Lo que el PRD no dice: propones, yo apruebo

El PRD ya trae, por pantalla, los textos, los datos semilla, los estados (6.2), los casos de borde (6.3) y los criterios de aceptación. **Todo eso es contrato, no propuesta.** Lo que propones en el prompt, antes de implementar, es lo que queda fuera. El PRD lo enlista en «Lo que la IA tendría que inventar»; además:

**Copy faltante.** Textos de ayuda dentro de los campos, nombres accesibles, mensajes que el PRD no escribe. Propónlos en la voz de §1 y márcalos como propuesta. Un texto que el PRD sí escribe se copia letra por letra.

**Responsive.** Declara qué pasa en cada ancho: qué se apila, qué se oculta. El PRD fija una sola regla: botón principal a ancho completo en celular, y la promesa y el precio de Portada visibles sin bajar.

**Interacción.** Hover, focus, active, disabled, transiciones. Toda animación respeta `prefers-reduced-motion`.

**Accesibilidad.** Texto alternativo, labels, orden de tabulación, landmarks, skip-link, foco dentro de los Dialog (ventana del código, aviso de privacidad, lista de espera). Si el contraste del UI kit no llega a AA, **repórtalo — no lo corrijas por tu cuenta**: es una desviación del contrato y la decide Santiago.

**Datos.** Cada dato mostrado tiene su origen en el PRD o en los documentos de contenido de `docs/`. Un dato sin origen no entra a pantalla: entra a supuestos.

> Regla de fondo: si en algún mensaje tuviste que explicarme algo que no está escrito en el prompt, ese algo es un hueco del documento. En la siguiente generación, sin el hilo, lo vas a inventar.

---

# 7. Componentes portables (nivel D)

El PRD no trae diagramas. Esta sección aplica a cualquier pieza con estado que se diseñe para **salir de este repo** (se copia a otro proyecto y funciona sin editarla). Viven en `components/diagrams/` o en la carpeta que diga su prompt. Que un componente sea portable se decide en su prompt; por defecto no lo es.

## Reglas de portabilidad — no negociables

1. **Cero acoplamiento a los tokens del proyecto.** Los colores entran como variables CSS con valor de respaldo.
2. **Los keyframes viajan con el componente**, junto con su bloque `prefers-reduced-motion`. Si se quedan en la página, la animación desaparece al copiarlo, sin error visible.
3. **Los límites de texto van en el tipo, no en un comentario**, y el componente advierte en desarrollo cuando se exceden.
4. **Dependencias declaradas, nunca implícitas.** Una librería de animación entra sólo si: (a) se declara en el encabezado y en `peerDependencies`; (b) se importa de forma diferida, fuera del camino crítico del LCP; (c) el componente funciona estático si no carga; (d) el cortocircuito de `prefers-reduced-motion` ocurre antes de importarla. Sin utilidades del repo ni imports con alias `@/`.
5. **`'use client'` sólo en el componente.** La sección que lo contiene sigue siendo Server Component.

## Accesibilidad: interactivo cambia la semántica

Un SVG estático es `role="img"` con `aria-label`. En cuanto responde a hover o clic, esa semántica miente. Las partes interactivas son elementos enfocables con nombre accesible propio; el resaltado nunca se comunica sólo por color; el equivalente textual completo sigue siendo obligatorio.

---

# 8. Archivos de prompt

Viven en `prompts/`. Uno por pantalla o por parte: `prompts/seo.md`, `prompts/tokens.md`, `prompts/portada.md`, `prompts/registro.md`, `prompts/clase-demo.md`, `prompts/apartar.md`, `prompts/mi-lugar.md`.

**Encabezado:** versión · **versión del PRD de la que sale** · entrada de diseño (ruta, formato y fecha, o «sin entrada») · nivel(es) de §4 que aplican · qué cambió desde la última generación.

**Cuerpo:**

1. Objetivo y paso del recorrido que implementa
2. Skills leídas
3. Clasificación de la entrada y valores extraídos (§4, §5)
4. Código existente inspeccionado, separando lo heredado (§0)
5. **Propuestas** pendientes de aprobación (§6)
6. Huecos y decisiones pendientes: qué falta, quién lo cierra
7. Archivos que cambian
8. Requisitos de implementación y de seguridad
9. **Criterios de aceptación**: los del PRD para esa pantalla, copiados, más los que agregue el prompt
10. Checks a correr y pasos manuales de prueba

**Compuerta — lectura en frío.** Alguien sin contexto lee el prompt y no tiene una sola pregunta que hacer. Cada pregunta que tendría es un hueco.

---

# 9. Arquitectura y stack

**Stack:** Next.js · TypeScript · Tailwind · shadcn/ui · Zod · Supabase (base de datos, Auth, Storage) · Nodemailer · Netlify.

```
app/[locale]/         rutas por idioma. El root layout vive aquí (§14). Server Components por defecto
components/ui/        primitivas shadcn. No se editan salvo para aplicar tokens
components/sections/  piezas de pantalla compuestas. Sin lógica de negocio
components/diagrams/  componentes portables (§7), si los hay
lib/                  schemas Zod, utilidades, clientes de Supabase, fechas. server-only donde aplique
content/<locale>/     copy y datos tipados. El copy NO vive incrustado en JSX
actions/              Server Actions. Validan, ejecutan, devuelven resultado tipado
supabase/             migraciones SQL: tablas, RLS, funciones lugares(), apartar(), unirse_lista(), datos semilla
docs/                 el PRD-Ejecutable, sólo en local (ignorado por git, §0)
design/               entradas de diseño (.png / .svg / .html)
prompts/              prompts de implementación
proxy.ts              idioma, cookie de origen y refresco de sesión (§10, §14). En Next 16 sustituye a middleware.ts
```

- `'use client'` sólo en la hoja del árbol que lo necesita. Nunca en un layout ni en una página completa.
- **Ningún componente llama a Supabase ni a otro servicio desde el navegador.** Leer, apartar, subir el comprobante, pedir y verificar el código: todo pasa por Server Components o Server Actions.
- TypeScript estricto. Sin `any`. Funciones pequeñas, tipos explícitos.
- Evita refactors no relacionados, sobreingeniería y funcionalidades no pedidas.

---

# 10. Registro, sesión y apartado

Es donde nace la métrica norte. Cada pieza se implementa completa o no se implementa. Las reglas de negocio están en el PRD (2, 3.2, 3.5, 3.6); aquí van las de ingeniería.

**Formularios.**

- **Zod**, el mismo schema en cliente y servidor; el servidor es la autoridad.
- Envío por **Server Action**, no por route handler.
- El error de servidor **nunca pierde lo que el usuario escribió**.
- Campos: sólo los de PRD 3.2. Del alumno, sólo nombre, edad, grado y nivel: son datos de menores.
- **Anti-spam en Registro:** honeypot + tiempo mínimo de llenado. Sin CAPTCHA en v1. El rate limit por IP es hueco (§15).

**Sesión sin contraseña.**

- El Registro crea la cuenta **desde el servidor con la clave de administrador**, ya confirmada y sin mandar código. La clase demo se ve sin código.
- «Entrar» **nunca crea cuentas**: con un correo no registrado no manda código.
- El código es de 6 dígitos, vence en 3600 s, sirve una vez y se reenvía como máximo una vez por minuto (configuración de Auth en Supabase).
- La sesión vive en cookies (`@supabase/ssr`) y dura hasta «Salir».

**Datos y concurrencia.**

- **RLS en todas las tablas**: cada familia lee sólo sus filas y no puede escribir `estado`, `monto_recibido` ni `prueba_*`. Que una familia vea datos de otra cambiando la URL es el defecto más grave del sitio.
- Apartar pasa **siempre** por `apartar(alumno, grupo)`, que bloquea el grupo, cuenta y guarda en una transacción. Dos familias no pueden tomar el mismo último lugar.
- El contador sale **siempre** de `lugares()`: un solo origen, el mismo número en todas las pantallas.
- Los comprobantes van al almacén privado `comprobantes`, con ruta `familia_id/inscripcion_id.ext`. JPG, PNG o PDF, hasta 10 MB, validado en servidor.

**Correos.** Sólo los 3 de PRD 3.5, por un solo SMTP configurado por variables de entorno. Un correo que falla **nunca** bloquea el registro ni el comprobante.

**Fechas.** Todo se calcula en `America/Merida` y se guarda con zona horaria. «Hoy» sale de una sola función: lee `APP_NOW` si existe (sólo en desarrollo y pruebas, PRD 3.4) y si no, el reloj real.

**Origen.** `?origen=anuncio|whatsapp|youtube` se guarda en una cookie de 7 días al llegar (gana la primera) y pasa a `familias.origen` al registrarse. No agrega campos ni se muestra.

**Selector de estados.** Existe sólo en desarrollo para ver cada variante de 6.2; en el build de producción no existe, ni siquiera oculto.

**Regla de ~3 pasos.** Si una tarea supera tres pasos visibles, o pide un dato que el sitio ya tuvo, es defecto de UX, no decisión de producto.

---

# 11. Medición y SEO

**Métrica.** Se calcula con Supabase (`familias`, `inscripciones`, `grupos`). No depende de JavaScript en el navegador.

**Eventos de cliente.** No hay proveedor de analítica decidido (§15). No hay archivo de eventos: se crea `lib/analytics.ts` cuando se decida el proveedor, no antes. Desde ese día, todo evento va tipado en ese archivo: un evento sin tipo no existe.

**SEO.** Metadata API por ruta (title, description, canonical, OG, Twitter). `sitemap.ts` y `robots.ts`. Un solo `h1` por página. Qué rutas se indexan, el JSON-LD y la imagen para compartir los decide el prompt de SEO, y cada pantalla nueva declara los suyos en su propio prompt. Las pantallas con sesión (Apartar lugar, Mi lugar) **nunca** se indexan.

**Presupuesto de rendimiento — se verifica, no se supone.** LCP < 2.5 s · CLS < 0.1 · INP < 200 ms en móvil con 4G simulado. **JS propio de cada pantalla < 30 KB comprimido**: lo que el navegador descarga para esa ruta, sin React, Next ni su runtime. El total se mide en el navegador (`next start`, recursos `.js`) y se reporta junto: la mayor parte es del framework, así que el total no es la meta. Fuentes por `next/font`. Imágenes por `next/image` con dimensiones explícitas. **YouTube nunca carga de entrada**: primero la miniatura de espacio reservado con título y duración; el reproductor carga al tocarla, con subtítulos encendidos, y si no carga en 10 s se ve el aviso de error del PRD.

---

# 12. Seguridad, entorno y checks

Sólo los valores `NEXT_PUBLIC_*` llegan al navegador; todo lo demás es server-only. La lista canónica vive en `.env.example`. **Una variable entra a `.env.example` cuando entra el código que la usa** (§14), no antes; esta tabla dice cuáles van a existir.

| Variable | Propósito | Exposición | Entra con |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL canónica para metadata y sitemap | navegador | SEO |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase | navegador | Registro |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Llave pública de Supabase; sin RLS no protege nada | navegador | Registro |
| `SUPABASE_SERVICE_ROLE_KEY` | Crear cuentas en el Registro. Salta RLS | **server only** | Registro |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Correos 1 y 3. Los mismos valores van en el SMTP de Auth de Supabase | **server only** | Registro |
| `APP_NOW` | «Hoy» congelado de PRD 3.4. **No existe en producción** | **server only** | La primera pantalla que calcule fechas |

- Nunca expongas secretos a código de navegador. La `SUPABASE_SERVICE_ROLE_KEY` sólo se importa desde módulos `server-only`.
- Nunca ejecutes lógica de negocio desde el navegador.
- **Datos de menores y bancarios:** ni en logs, ni en URLs, ni en mensajes de error.
- **`.env.example` nunca recibe valores reales**, ni los datos bancarios, ni correos personales. Si el repo es público, un secreto commiteado se indexa en minutos.

**Comandos, desde la raíz:**

- `npm run typecheck` — `tsc --noEmit`. En un clon nuevo corre antes `npm run build` o `npm run dev`: los tipos `PageProps` y `LayoutProps` se generan en `.next/`.
- `npm run lint` — ESLint
- `npm run build` — obligatorio si tocaste rutas, config o módulos de servidor
- `npm run dev` / `npm run start`

Tras implementar corre **typecheck y lint como mínimo**. Reporta la salida exacta. **No afirmes que un check pasó sin haberlo corrido.**

---

# 13. Verificación visual

La revisión no es opinión: es cotejo contra el PRD, el UI kit y, si existe, la entrada de `design/`.

1. Levanta `npm run dev` con los datos congelados de PRD 3.4 (`APP_NOW` y la semilla de Supabase).
2. Captura en **375 / 768 / 1440 px**, cada estado de 6.2 con el selector de estados.
3. Compara **valor por valor**: textos contra el PRD, color, tipografía, espaciado y radio contra el UI kit.
4. Recorre la pantalla **sólo con teclado**, Dialogs incluidos, y verifica que el contenido largo no desborde.
5. Corre `web-design-guidelines` sobre el código de la pantalla.
6. Recorre uno por uno los criterios de aceptación de la pantalla y, al terminar la última, los del recorrido completo (PRD, «Pie»).

**Reporta en tres cubetas: cumple · no cumple · no verificable.** Un criterio que no pudiste verificar se reporta como no verificado, nunca como aprobado.

---

# 14. Git, versionado, i18n y despliegue

Decisiones tomadas fuera del código. Si no están aquí, la siguiente sesión las reinventa distinto.

## Convención de commits

Conventional Commits: `tipo(ámbito): descripción`.

Tipos en uso: `feat`, `fix`, `docs`, `style`, `chore`, `refactor`.

1. **Imperativo y en minúscula.** «corrige», no «corregido» ni «Correcciones».
2. **Máximo ~50 caracteres en la primera línea, sin punto final.**
3. **El porqué va en el cuerpo**, después de una línea en blanco. El qué ya se ve en el diff; lo que no se ve es la razón.

## Versionado

`MAYOR.MENOR.PARCHE`, interpretado como severidad de cambio:

| Parte | Cuándo subirla | Ejemplo |
| --- | --- | --- |
| PARCHE | Correcciones que no cambian el contenido | Ajustar un espaciado, corregir metadata |
| MENOR | Contenido o pantallas nuevas | Agregar la pantalla Registro |
| MAYOR | Rediseño o cambio estructural | Cambiar la identidad visual completa |

**`1.0.0` se reserva** para el día que el recorrido completo, de Portada a Mi lugar, esté en producción apartando lugares reales. Antes de eso el sitio vive en `0.x`.

**Mientras el sitio viva en `0.x`, la versión vive sólo en el campo `version` de `package.json`** y no se crean tags: el historial de commits ya traza cada cambio. **El primer tag es `v1.0.0`**, anotado (`git tag -a v1.0.0 -m "..."`). Desde ahí, cada versión lleva su tag anotado y el tag es la fuente de verdad, con `package.json` sincronizado.

## Ramas

**Mientras Santiago sea el único programador, todo va directo a `main`**, sin ramas ni pull requests: el historial de commits ya traza cada cambio. Cuando entre otra persona al código:

- Configuración y mantenimiento siguen directo a `main`.
- **Una rama por prompt**: `feat/seo`, `feat/registro`.
- Cada pull request genera un **deploy preview en Netlify con URL propia**: ahí se hacen las capturas de 375/768/1440 del §13.

Mientras tanto, las capturas del §13 se hacen en local y se repiten en el deploy de producción. Verificar en local no es lo mismo que verificar en el entorno real.

## i18n

Next 16 no tiene configuración de i18n para App Router. La llave `i18n` de `next.config` es de Pages Router y **falla en silencio** si se usa aquí. La implementación son tres piezas:

| Pieza | Rol |
| --- | --- |
| `app/[locale]/` | Segmento de ruta. El **root layout vive dentro**, requisito de `next/root-params` |
| `proxy.ts` | Detecta `Accept-Language` y redirige. **Sustituye a `middleware.ts`**, deprecado en Next 16 |
| `lib/i18n.ts` | Fuente única de `LOCALES`, `DEFAULT_LOCALE` y el mapa a `lang` |

**URL corta, `lang` con región.** La URL usa `/es`; el `<html>` declara `es-MX`.

**`LOCALES` refleja lo que existe, no lo planeado.** Hoy sólo `es`. El PRD es sólo en español de México; sumar otro idioma está fuera de alcance.

Leer el locale en Server Components se hace con `next/root-params`, no con prop drilling. No funciona en Client Components, Server Actions ni Route Handlers.

## Herramientas: cuándo entra cada una

Nada se instala antes de tener un consumidor real. Una dependencia sin uso en el `package.json` es deuda desde el primer commit.

| Herramienta | Entra cuando | Por qué no antes |
| --- | --- | --- |
| Zod | Se construye Registro | Sin schema que validar, es dependencia huérfana |
| `@supabase/supabase-js` y `@supabase/ssr` | Se construye Registro | Es la primera pantalla que guarda datos |
| Nodemailer | Se construye Registro (correo 1) | Antes no hay correo que mandar |
| Playwright | Existe Registro | Automatiza el §13; sin formularios no hay qué probar |
| Chrome DevTools MCP | La Portada está en pie | Mide LCP/CLS/INP del §11 contra algo real |
| `@next/bundle-analyzer` | Se acerca el límite de 30 KB propios | Es lo que hace verificable el presupuesto del §11 |

**Animación.** El default es **CSS más `tw-animate-css`**, ya instalado, que cuesta 0 KB adicionales. Una librería de animación no entra como dependencia general: sólo dentro de un componente del §7 que la justifique, con el peso medido en su prompt.

## Despliegue

**Netlify, plan gratis** (PRD 3.1 y 3.3). Netlify detecta Next.js y aplica su adaptador: sin build command manual.

- **Riesgo a verificar en el primer deploy:** que `proxy.ts`, las Server Actions y `next/root-params` funcionen en Netlify con Next 16. Si algo no funciona, se reporta antes de cambiar la arquitectura.
- `NEXT_PUBLIC_SITE_URL` y el resto de variables se dan de alta **en Netlify**, por contexto (producción y deploy previews). Sin dominio propio, la URL es la gratuita `.netlify.app`.
- Node se fija en el major 24: `engines: { node: "24.x" }` en `package.json` y `NODE_VERSION=24` en Netlify (o un `.nvmrc`). Netlify no lee `engines`.
- Si el sitio pasa el límite del plan gratis, Netlify lo pausa hasta el mes siguiente; Santiago revisa el consumo la semana del lanzamiento.
- Supabase gratis pausa el proyecto tras una semana sin uso: Santiago entra al menos una vez por semana en los meses sin movimiento.

---

# 15. Huecos abiertos

Lo que hoy no está decidido. **No lo cierres por tu cuenta**: decláralo en el prompt que lo toque.

| Hueco | Quién lo cierra | Mientras tanto |
| --- | --- | --- |
| Valores provisionales de PRD 3.3 (historia, videos, aviso de privacidad, datos bancarios, WhatsApp, tiempos) | Santiago | Se usa el valor provisional del PRD |
| Texto completo del aviso de privacidad | Santiago (LFPDPPP) | El resumen provisional de PRD 3.2 |
| Dominio del sitio y dirección que manda los correos | Santiago | `.netlify.app` y univelmasacademy@gmail.com |
| Proveedor de analítica de eventos | Santiago | Sin eventos de cliente; la métrica sale de Supabase |
| Dónde vive el rate limit por IP del Registro (Netlify gratis no trae almacén) | Se propone en `prompts/registro.md` | Honeypot y tiempo mínimo |