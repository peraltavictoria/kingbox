# AGENTS.md

Página web y panel de administración de King Boxing (club de kickboxing). Next.js, Tailwind, shadcn/ui, Postgres (Neon) con el ORM que se decida (Drizzle o Prisma), validación con Zod, imágenes y comprobantes en Cloudflare R2, deploy en Vercel.

Diseño de referencia (home y panel admin): https://claude.ai/artifact/WqoihTTL21ZmRYh8HeZjxi

## Reglas
- Los archivos subidos (fotos de clases y entrenadores, comprobantes de transferencia) van a R2 vía SDK compatible con S3, nunca a la base ni al repo. En la base solo se guarda la clave o URL.
- No hagas `git commit` ni `git push`; dejá los cambios en el working tree. Excepción: ayuda pedida para resolver un conflicto de merge.
- Preguntá antes de agregar una dependencia o cambiar el esquema de la base, salvo pedido explícito.
- Preguntá antes de sumar un servicio con costo.
- Orden de trabajo: primero todo el backend (tareas B0 a B13) y recién cuando esté terminado y probado se empieza el frontend (F0 a F13). No hagas pantallas de una tarea cuya lógica todavía no existe.
- Solo el dueño entra a `/admin`. Toda server action del admin verifica la sesión antes de hacer nada.
- Todo dato que llega del cliente se valida con Zod en el servidor, aunque el formulario ya valide.
- El estado de pago (pagado, impago) se calcula al consultar, a partir de la fecha del último pago confirmado más un mes. No se guarda ni se actualiza con procesos diarios. La baja sí se guarda y no cuenta como impago.
- Al empezar una tarea que edita archivos existentes, corré git fetch y git status -sb. Si la rama está atrasada respecto del remoto, avisame y esperá a que haga pull antes de editar.
- Los textos con acentos y ñ se escriben en UTF-8 real. Nunca los reemplaces por `?` ni los escribas con redirecciones de shell (`>`, `echo`, `Set-Content`); editá los archivos con el editor o la herramienta de edición. `npm run test` falla si queda un acento perdido.

## No construir
Cobro automático con pasarelas (la transferencia se confirma a mano con el comprobante y el efectivo se registra en persona), emails automáticos, app móvil nativa, múltiples roles de usuario (hay un solo dueño), validación automática de comprobantes. Solo web y online, sin modo offline.

## Estilo
- Envolvé la lógica en funciones.
- Llaves siempre en if/else/for/while, aunque sea una línea.
- `const` antes que `let`; ternario en vez de reasignar.
- Sin comentarios salvo código genuinamente no obvio.
- Más de 2 argumentos: un objeto como parámetro.
- Constantes que nunca cambian en UPPER_SNAKE_CASE.
- Nombres de 1 a 3 palabras, máximo 5.
- Variables, props y funciones propias en español (`resultado`, `errores`, `pendiente`, `abierto`, `enviar`, `onListo`). El inglés queda para APIs de librerías (`open`/`onOpenChange` de shadcn). Nada de `result`, `res`, `data`, `d`, `isPending`, `submit`, `onDone`, `next`, `previous`.
- Archivos y componentes de UI en español (`alta-dialog.tsx`, no `add-alumno-dialog.tsx`).
- Imports relativos dentro de una sección (`./`, `../actions`); alias `@/` para `lib/` y `components/`.
- Antes de terminar, Prettier sobre los archivos tocados (`npx prettier --write <archivos>`). No uses `npm run format`: también formatea `components/ui`.

## Diseño
- Paleta: negro, rojo y blanco. Los colores salen de los tokens de `globals.css` (`primary` es el rojo, la sidebar del admin es negra); no escribas hex sueltos.
- Títulos con `font-heading` (Big Shoulders, en mayúsculas) y texto en Geist. Radio base `--radius: 1rem`.
- Usá componentes de shadcn antes de armar uno propio. Los badges de estado (pagado, impago, de baja) se definen una sola vez.
- El logo del hero y las etiquetas flotan con `animate-float` y `animate-float-offset`. Respetá `prefers-reduced-motion`.
- Los gráficos del admin usan Chart.js (`react-chartjs-2`) en componentes cliente; los datos se consultan en el servidor y se pasan como props.
- La interfaz va en español (Argentina).

## Dónde vive cada cosa
- Antes de crear una constante, etiqueta o helper, buscá en `lib/` si ya existe.
- Convención de carpetas (crearlas cuando hagan falta): vencimiento y fechas en `lib/vencimiento.ts`, etiquetas de estado y colores de badges en `lib/estados.ts`, esquemas de Zod en `lib/validaciones/`, cliente de R2 en `lib/r2.ts`.
- Una regla de dominio (monto, vencimiento, tamaño de archivo, validaciones) se escribe una vez en `lib/` y la usan el cliente y la server action.
- Piezas compartidas entre diálogos de una sección van a un archivo propio; un diálogo no importa de otro.
- Un componente de más de ~300 líneas se separa en componentes.

## Docs
Leé antes de escribir código del tema:
- `docs/dominio.md`: reglas de negocio (inscripción, pendientes, pagos, vencimiento, baja, estadísticas).
- `docs/modelo-de-datos.md`: esquema, queries y migraciones.
- `docs/roles-y-acceso.md`: login del dueño y protección de `/admin`.
- `docs/tareas.md`: lista de tareas B0 a B13 (backend) y F0 a F13 (frontend).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
