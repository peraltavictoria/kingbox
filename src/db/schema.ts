import {
  boolean,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  time,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const estadoAlumno = pgEnum("estado_alumno", [
  "pendiente",
  "activo",
  "baja",
  "rechazado",
]);

export const tipoPago = pgEnum("tipo_pago", ["inscripcion", "cuota"]);

export const metodoPago = pgEnum("metodo_pago", ["efectivo", "transferencia"]);

export const estadoPago = pgEnum("estado_pago", [
  "pendiente",
  "confirmado",
  "rechazado",
]);

export const tipoAviso = pgEnum("tipo_aviso", [
  "clase",
  "torneo",
  "evento",
  "aviso",
]);

export const alumnos = pgTable(
  "alumnos",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    nombre: text("nombre").notNull(),
    apellido: text("apellido").notNull(),
    email: text("email").notNull(),
    telefono: text("telefono").notNull(),
    estado: estadoAlumno("estado").notNull().default("pendiente"),
    motivoRechazo: text("motivo_rechazo"),
    creadoEn: timestamp("creado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
    aceptadoEn: timestamp("aceptado_en", { withTimezone: true }),
    bajaEn: timestamp("baja_en", { withTimezone: true }),
  },
  (tabla) => [index("alumnos_estado_idx").on(tabla.estado)],
);

export const clases = pgTable("clases", {
  id: uuid("id").primaryKey().defaultRandom(),
  nombre: text("nombre").notNull(),
  descripcion: text("descripcion").notNull(),
  nivel: text("nivel").notNull(),
  imagenClave: text("imagen_clave"),
  activa: boolean("activa").notNull().default(true),
  orden: integer("orden").notNull().default(0),
});

export const horarios = pgTable(
  "horarios",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    claseId: uuid("clase_id")
      .notNull()
      .references(() => clases.id, { onDelete: "cascade" }),
    dia: integer("dia").notNull(),
    horaInicio: time("hora_inicio").notNull(),
    horaFin: time("hora_fin").notNull(),
  },
  (tabla) => [index("horarios_clase_idx").on(tabla.claseId)],
);

export const entrenadores = pgTable("entrenadores", {
  id: uuid("id").primaryKey().defaultRandom(),
  nombre: text("nombre").notNull(),
  especialidad: text("especialidad").notNull(),
  fotoClave: text("foto_clave"),
  orden: integer("orden").notNull().default(0),
  activo: boolean("activo").notNull().default(true),
});

export const inscripciones = pgTable(
  "inscripciones",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    alumnoId: uuid("alumno_id")
      .notNull()
      .references(() => alumnos.id, { onDelete: "cascade" }),
    claseId: uuid("clase_id")
      .notNull()
      .references(() => clases.id, { onDelete: "cascade" }),
    creadoEn: timestamp("creado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (tabla) => [
    uniqueIndex("inscripciones_alumno_clase_idx").on(
      tabla.alumnoId,
      tabla.claseId,
    ),
    index("inscripciones_clase_idx").on(tabla.claseId),
  ],
);

export const pagos = pgTable(
  "pagos",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    alumnoId: uuid("alumno_id")
      .notNull()
      .references(() => alumnos.id, { onDelete: "cascade" }),
    tipo: tipoPago("tipo").notNull(),
    metodo: metodoPago("metodo").notNull(),
    monto: integer("monto").notNull(),
    fechaPago: date("fecha_pago").notNull(),
    comprobanteClave: text("comprobante_clave"),
    estado: estadoPago("estado").notNull().default("pendiente"),
    creadoEn: timestamp("creado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (tabla) => [
    index("pagos_alumno_fecha_idx").on(tabla.alumnoId, tabla.fechaPago.desc()),
  ],
);

export const config = pgTable("config", {
  id: integer("id").primaryKey().default(1),
  cuotaMensual: integer("cuota_mensual").notNull().default(0),
  montoInscripcion: integer("monto_inscripcion").notNull().default(0),
  aliasTransferencia: text("alias_transferencia").notNull().default(""),
  titular: text("titular").notNull().default(""),
});

export const avisos = pgTable(
  "avisos",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    titulo: text("titulo").notNull(),
    texto: text("texto").notNull(),
    tipo: tipoAviso("tipo").notNull().default("aviso"),
    fecha: date("fecha"),
    imagenClave: text("imagen_clave"),
    link: text("link"),
    activo: boolean("activo").notNull().default(true),
    orden: integer("orden").notNull().default(0),
    creadoEn: timestamp("creado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (tabla) => [index("avisos_activo_idx").on(tabla.activo)],
);

export type Alumno = typeof alumnos.$inferSelect;
export type NuevoAlumno = typeof alumnos.$inferInsert;
export type Clase = typeof clases.$inferSelect;
export type NuevaClase = typeof clases.$inferInsert;
export type Horario = typeof horarios.$inferSelect;
export type NuevoHorario = typeof horarios.$inferInsert;
export type Entrenador = typeof entrenadores.$inferSelect;
export type NuevoEntrenador = typeof entrenadores.$inferInsert;
export type Inscripcion = typeof inscripciones.$inferSelect;
export type NuevaInscripcion = typeof inscripciones.$inferInsert;
export type Pago = typeof pagos.$inferSelect;
export type NuevoPago = typeof pagos.$inferInsert;
export type Config = typeof config.$inferSelect;
export type NuevaConfig = typeof config.$inferInsert;
export type Aviso = typeof avisos.$inferSelect;
export type NuevoAviso = typeof avisos.$inferInsert;

export const usuarios = pgTable("usuarios", {
  id: text("id").primaryKey(),
  name: text("nombre").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verificado").notNull().default(false),
  image: text("imagen"),
  createdAt: timestamp("creado_en", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("actualizado_en", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const sesiones = pgTable(
  "sesiones",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expira_en", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("creado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("actualizado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
    ipAddress: text("ip"),
    userAgent: text("agente_usuario"),
    userId: text("usuario_id")
      .notNull()
      .references(() => usuarios.id, { onDelete: "cascade" }),
  },
  (tabla) => [index("sesiones_usuario_idx").on(tabla.userId)],
);

export const cuentas = pgTable(
  "cuentas",
  {
    id: text("id").primaryKey(),
    accountId: text("cuenta_id").notNull(),
    providerId: text("proveedor_id").notNull(),
    userId: text("usuario_id")
      .notNull()
      .references(() => usuarios.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expira_en", {
      withTimezone: true,
    }),
    refreshTokenExpiresAt: timestamp("refresh_token_expira_en", {
      withTimezone: true,
    }),
    scope: text("alcance"),
    password: text("clave"),
    createdAt: timestamp("creado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("actualizado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (tabla) => [index("cuentas_usuario_idx").on(tabla.userId)],
);

export const verificaciones = pgTable(
  "verificaciones",
  {
    id: text("id").primaryKey(),
    identifier: text("identificador").notNull(),
    value: text("valor").notNull(),
    expiresAt: timestamp("expira_en", { withTimezone: true }).notNull(),
    createdAt: timestamp("creado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("actualizado_en", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (tabla) => [index("verificaciones_identificador_idx").on(tabla.identifier)],
);

export type Usuario = typeof usuarios.$inferSelect;
export type NuevoUsuario = typeof usuarios.$inferInsert;
export type Sesion = typeof sesiones.$inferSelect;
export type NuevaSesion = typeof sesiones.$inferInsert;
export type Cuenta = typeof cuentas.$inferSelect;
export type NuevaCuenta = typeof cuentas.$inferInsert;
export type Verificacion = typeof verificaciones.$inferSelect;
export type NuevaVerificacion = typeof verificaciones.$inferInsert;
