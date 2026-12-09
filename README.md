# UnivelMas-Academy

Webapp de **UnivelMas Academy**: el recorrido «De conocer UnivelMas a apartar
su lugar» para un programa de inglés en línea de 12 meses, con clases en vivo,
para estudiantes de 11 a 15 años. Lo contratan sus papás.

Cinco pantallas: Portada → Registro → Clase demo → Apartar lugar → Mi lugar.
No es un LMS: no da clases ni lleva seguimiento mensual.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind 4 · shadcn/ui · Supabase · Netlify

## Requisitos

- Node.js 24.x
- El PRD-Ejecutable en `docs/prd-ejecutable.md`. No está en el repo (trae datos privados): pídelo a quien mantiene el proyecto.

## Arranque

```bash
npm install
cp .env.example .env.local   # rellena los valores
npm run dev
```

Abre http://localhost:3000; redirige a `/es`.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

Tras cualquier cambio corre **`typecheck` y `lint` como mínimo**.

## Estructura

```
app/[locale]/         rutas por idioma. Server Components por defecto
components/ui/        primitivas shadcn
components/sections/  piezas de pantalla compuestas
content/es/           copy y datos tipados. El copy NO vive en JSX
lib/                  schemas, utilidades, clientes de Supabase, i18n
actions/              Server Actions
supabase/             migraciones SQL, RLS y funciones
docs/                 el PRD-Ejecutable (sólo local)
design/               entradas de diseño (.png / .svg / .html)
prompts/              prompts de implementación
proxy.ts              detección de idioma y redirección
```

## Cómo se trabaja aquí

El flujo completo (PRD, entradas de diseño, prompts, versionado y convención de
commits) está en [`AGENTS.md`](./AGENTS.md). Léelo antes de contribuir.
