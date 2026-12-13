# Modelo de datos

Postgres en Neon. El ORM está **a definir** (Drizzle o Prisma): este documento describe las tablas sin atarse a uno. No cambies el esquema sin preguntar.

## Convenciones
- Ids: uuid o serial, lo que use el ORM elegido.
- Dinero: enteros en pesos, sin decimales.
- Fechas de pago: tipo `date`. Marcas de tiempo: `timestamptz`.
- Zona horaria para calcular vencimientos: America/Argentina/Tucuman.
- En la base solo se guardan claves de R2, nunca archivos.

## Tablas

### alumnos
| columna | tipo | nota |
|---|---|---|
| id | pk | |
| nombre, apellido | texto | |
| email, telefono | texto | |
| estado | `pendiente` / `activo` / `baja` / `rechazado` | |
| motivo_rechazo | texto, nulo | |
| creado_en | timestamptz | |
| aceptado_en | timestamptz, nulo | |
| baja_en | timestamptz, nulo | |

### clases
| columna | tipo | nota |
|---|---|---|
| id | pk | |
| nombre | texto | |
| descripcion, nivel | texto | |
| imagen_clave | texto, nulo | clave en R2 |
| activa | booleano | |
| orden | entero | |

### horarios
| columna | tipo | nota |
|---|---|---|
| id | pk | |
| clase_id | fk a clases | |
| dia | entero 0 a 6 | |
| hora_inicio, hora_fin | time | |

### entrenadores
| columna | tipo | nota |
|---|---|---|
| id | pk | |
| nombre, especialidad | texto | |
| foto_clave | texto, nulo | clave en R2 |
| orden | entero | |
| activo | booleano | |

### inscripciones
Une alumnos con clases. Único por (alumno_id, clase_id).

| columna | tipo |
|---|---|
| id | pk |
| alumno_id | fk a alumnos |
| clase_id | fk a clases |
| creado_en | timestamptz |

### pagos
| columna | tipo | nota |
|---|---|---|
| id | pk | |
| alumno_id | fk a alumnos | |
| tipo | `inscripcion` / `cuota` | |
| metodo | `efectivo` / `transferencia` | |
| monto | entero | se guarda en cada pago |
| fecha_pago | date | |
| comprobante_clave | texto, nulo | solo transferencia, bucket privado |
| estado | `pendiente` / `confirmado` / `rechazado` | |
| creado_en | timestamptz | |

### config
Una sola fila.

| columna | tipo |
|---|---|
| cuota_mensual | entero |
| monto_inscripcion | entero |
| alias_transferencia | texto |
| titular | texto |

Las tablas de usuario y sesión del dueño las genera la librería de login (ver `roles-y-acceso.md`).

## Datos derivados (no se guardan)
- **Vencimiento:** `max(fecha_pago)` de los pagos `cuota` en estado `confirmado` del alumno, más 1 mes calendario.
- **Estado de pago:** pagado o impago según el vencimiento. Solo para alumnos `activo`.
- **Estadísticas:** conteos agrupados desde `alumnos`, `inscripciones` y `pagos`.

## Índices sugeridos
- `alumnos(estado)`
- `pagos(alumno_id, fecha_pago desc)`
- `inscripciones(clase_id)`
