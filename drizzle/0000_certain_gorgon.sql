CREATE TYPE "public"."estado_alumno" AS ENUM('pendiente', 'activo', 'baja', 'rechazado');--> statement-breakpoint
CREATE TYPE "public"."estado_pago" AS ENUM('pendiente', 'confirmado', 'rechazado');--> statement-breakpoint
CREATE TYPE "public"."metodo_pago" AS ENUM('efectivo', 'transferencia');--> statement-breakpoint
CREATE TYPE "public"."tipo_pago" AS ENUM('inscripcion', 'cuota');--> statement-breakpoint
CREATE TABLE "alumnos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nombre" text NOT NULL,
	"apellido" text NOT NULL,
	"email" text NOT NULL,
	"telefono" text NOT NULL,
	"estado" "estado_alumno" DEFAULT 'pendiente' NOT NULL,
	"motivo_rechazo" text,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL,
	"aceptado_en" timestamp with time zone,
	"baja_en" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "clases" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nombre" text NOT NULL,
	"descripcion" text NOT NULL,
	"nivel" text NOT NULL,
	"imagen_clave" text,
	"activa" boolean DEFAULT true NOT NULL,
	"orden" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "config" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"cuota_mensual" integer DEFAULT 0 NOT NULL,
	"monto_inscripcion" integer DEFAULT 0 NOT NULL,
	"alias_transferencia" text DEFAULT '' NOT NULL,
	"titular" text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "entrenadores" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nombre" text NOT NULL,
	"especialidad" text NOT NULL,
	"foto_clave" text,
	"orden" integer DEFAULT 0 NOT NULL,
	"activo" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "horarios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"clase_id" uuid NOT NULL,
	"dia" integer NOT NULL,
	"hora_inicio" time NOT NULL,
	"hora_fin" time NOT NULL
);
--> statement-breakpoint
CREATE TABLE "inscripciones" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"alumno_id" uuid NOT NULL,
	"clase_id" uuid NOT NULL,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pagos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"alumno_id" uuid NOT NULL,
	"tipo" "tipo_pago" NOT NULL,
	"metodo" "metodo_pago" NOT NULL,
	"monto" integer NOT NULL,
	"fecha_pago" date NOT NULL,
	"comprobante_clave" text,
	"estado" "estado_pago" DEFAULT 'pendiente' NOT NULL,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "horarios" ADD CONSTRAINT "horarios_clase_id_clases_id_fk" FOREIGN KEY ("clase_id") REFERENCES "public"."clases"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inscripciones" ADD CONSTRAINT "inscripciones_alumno_id_alumnos_id_fk" FOREIGN KEY ("alumno_id") REFERENCES "public"."alumnos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inscripciones" ADD CONSTRAINT "inscripciones_clase_id_clases_id_fk" FOREIGN KEY ("clase_id") REFERENCES "public"."clases"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pagos" ADD CONSTRAINT "pagos_alumno_id_alumnos_id_fk" FOREIGN KEY ("alumno_id") REFERENCES "public"."alumnos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "alumnos_estado_idx" ON "alumnos" USING btree ("estado");--> statement-breakpoint
CREATE INDEX "horarios_clase_idx" ON "horarios" USING btree ("clase_id");--> statement-breakpoint
CREATE UNIQUE INDEX "inscripciones_alumno_clase_idx" ON "inscripciones" USING btree ("alumno_id","clase_id");--> statement-breakpoint
CREATE INDEX "inscripciones_clase_idx" ON "inscripciones" USING btree ("clase_id");--> statement-breakpoint
CREATE INDEX "pagos_alumno_fecha_idx" ON "pagos" USING btree ("alumno_id","fecha_pago" DESC NULLS LAST);