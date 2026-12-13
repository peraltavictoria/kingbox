# Tareas

Orden: primero todo el backend (B0 a B13), probado sin pantallas. Después el frontend (F0 a F13).

## Backend
- **B0, Base del proyecto:** Next.js, Tailwind, shadcn, Neon, ORM, variables de entorno, deploy en Vercel, `globals.css`. Listo cuando el proyecto despliega y se conecta a la base.
- **B1, Base de datos:** tablas de `modelo-de-datos.md`, migraciones y datos de prueba. Listo cuando se crean desde cero con un comando.
- **B2, Login del dueño:** sesión y middleware de `/admin`. Listo cuando sin sesión ninguna acción del admin responde.
- **B3, Configuración:** cuota, inscripción y datos de transferencia. Listo cuando el dueño los cambia y la home pública los lee.
- **B4, Clases y horarios:** alta, edición, baja y lectura pública. Listo cuando se listan con sus horarios.
- **B5, Entrenadores y fotos:** CRUD y subida a R2 con URL firmada. Listo cuando se sube una foto y se lee su URL.
- **B6, Inscripción pública:** Server Action con Zod. Listo cuando crea alumno `pendiente` con sus clases y, si hay transferencia, guarda el comprobante.
- **B7, Pendientes:** listar, aceptar y rechazar. Listo cuando aceptar deja al alumno `activo` con sus pagos iniciales.
- **B8, Pagos:** registrar efectivo o transferencia, confirmar comprobantes, historial. Listo cuando cada pago queda con su estado y monto.
- **B9, Estado y vencimiento:** función de vencimiento y estado. Listo cuando pasa los casos de `dominio.md`.
- **B10, Listado de alumnos:** búsqueda, filtros por clase y estado, paginación. Listo cuando los filtros se combinan.
- **B11, Baja:** dar de baja con fecha. Listo cuando el alumno sale de activos sin contar como impago.
- **B12, Estadísticas:** conteos, datos de los tres gráficos y alumnos por clase. Listo cuando los números coinciden con los datos de prueba.
- **B13, Pruebas:** tests de vencimiento (fin de mes, año bisiesto, pago adelantado) y de las validaciones con Vitest. Listo cuando pasan todos.

## Frontend
- **F0, Base visual:** fuentes con `next/font`, componentes de shadcn, layout público.
- **F1, Hero:** título, botones, logo flotante, fondo de puntos y etiquetas.
- **F2, Clases:** cards desde la base.
- **F3, Horarios:** tabla semanal con filtro por clase.
- **F4, Cuota:** cuota mensual e inscripción de pago único.
- **F5, Entrenadores:** cards con foto.
- **F6, Formulario de inscripción:** react-hook-form con Zod, subida de comprobante, éxito y error.
- **F7, Admin base:** login y layout con sidebar negra.
- **F8, Resumen:** tarjetas y gráficos con Chart.js.
- **F9, Pendientes:** tabla con aceptar, rechazar y ver comprobante.
- **F10, Alumnos:** tabla, filtros, badges, registrar pago y baja con confirmación.
- **F11, Pagos y alumnos por clase:** formulario de pago y lista por actividad.
- **F12, Responsive y accesibilidad:** celular, teclado y contraste.
- **F13, Pulido final:** estados de carga y vacíos, errores, metadatos y dominio.

Cada tarea de frontend se considera lista cuando se ve como el diseño de referencia y usa la lógica del backend ya probada.
