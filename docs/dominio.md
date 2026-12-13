# Dominio

Reglas de negocio de King Boxing. Lo marcado como **A confirmar** todavía no está decidido; no lo des por cerrado en el código.

## Actores
- **Visitante:** ve la home y puede inscribirse. No tiene cuenta.
- **Dueño:** único usuario con cuenta. Entra a `/admin`.
- Los alumnos no tienen login: existen como registros que gestiona el dueño.

## Inscripción (pública)
1. El visitante completa el formulario: nombre, apellido, email, teléfono, una o más clases y método de pago (efectivo en persona o transferencia). Campos extra (por ejemplo DNI): **a confirmar**.
2. Si elige transferencia, adjunta el comprobante (imagen o PDF) y se guarda en R2.
3. El resultado es un alumno en estado `pendiente` con sus inscripciones a clases.
4. Todo se valida con Zod en el servidor.

## Pendientes
- El dueño ve cada solicitud con sus clases, método de pago y, si hay, el comprobante.
- **Aceptar:** el alumno pasa a `activo` y se registran el pago de inscripción (único) y la primera cuota. **A confirmar** que se cobren juntos.
- **Rechazar:** el alumno pasa a `rechazado`, con motivo opcional. No cuenta en ninguna estadística.
- Transferencia: el dueño revisa el comprobante antes de aceptar. Efectivo: acepta cuando cobra en persona.

## Pagos
- Tipos: `inscripcion` (una sola vez) y `cuota` (mensual).
- Métodos: `efectivo` y `transferencia`.
- Cada pago guarda su monto, así que cambiar la cuota en la configuración no modifica pagos viejos.
- Solo los pagos `confirmado` cuentan para el vencimiento.
- El dueño puede registrar un pago desde el panel (alumno, método, fecha, monto).

## Vencimiento y estado de pago
- Vence = fecha del último pago de cuota confirmado + 1 mes calendario (30 o 31 días según el mes).
  - 5/3 → 5/4
  - 31/1 → 28/2 (29/2 en año bisiesto)
  - 30/12 → 30/1
- El estado se calcula al consultar, no se guarda:
  - **Pagado:** hoy es menor o igual al vencimiento. **A confirmar** si el día del vencimiento todavía cuenta como pagado.
  - **Impago:** pasó el vencimiento, hasta que registre un nuevo pago.
- Si paga antes de vencer, el nuevo mes igual cuenta desde la fecha de pago (regla pedida por el dueño). **A confirmar.**
- Las fechas se calculan en la zona horaria de Argentina (UTC-3).

## Estados del alumno
- Guardados: `pendiente`, `activo`, `baja`, `rechazado`.
- Derivado solo para `activo`: pagado o impago.

## Baja
- Botón "Dar de baja" con confirmación.
- Guarda la fecha de baja. El alumno no cuenta como activo ni como impago.
- Se conserva todo su historial de pagos; nunca se borra.
- Reactivar: opcional, no se construye salvo pedido.

## Clases y horarios
- Un alumno puede estar en varias clases.
- Cada clase tiene horarios por día de la semana. La home los muestra y puede filtrarlos por clase.
- **Cuota por alumno o por clase: a confirmar.** Cambia las tablas y el cálculo de vencimiento.

## Configuración
- Cuota mensual, monto de inscripción y datos para la transferencia (alias y titular), editables por el dueño.
- La home muestra solo cuota mensual e inscripción (pago único).

## Estadísticas
- Tarjetas: activos (pagados + impagos), pagados, impagos, pendientes y de baja.
- Dona: estado de los alumnos.
- Líneas: inscripciones por mes, últimos 6 meses.
- Barras: pagos por mes y por método, últimos 6 meses.
- Alumnos por clase: cantidad de alumnos activos en cada una.
- Listado de alumnos: búsqueda por nombre y filtros por clase y estado, con paginación.

## Archivos
- Fotos de clases y entrenadores: públicas.
- Comprobantes: privados, solo los ve el dueño.
- Tipos permitidos y tamaño máximo: constantes únicas en `lib/`, usadas por el cliente y el servidor. Valores **a confirmar**.

## Pendientes de definir
1. Cuota por alumno o por clase.
2. ORM: Drizzle o Prisma.
3. Campos extra del alumno.
4. Si inscripción y primera cuota se cobran juntas.
5. Si el día del vencimiento cuenta como pagado.
6. Cómo se cuenta un pago adelantado.
7. Tipos y tamaño máximo de comprobantes.
