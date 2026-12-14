CREATE TYPE "public"."tipo_aviso" AS ENUM('clase', 'torneo', 'evento', 'aviso');--> statement-breakpoint
CREATE TABLE "avisos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"titulo" text NOT NULL,
	"texto" text NOT NULL,
	"tipo" "tipo_aviso" DEFAULT 'aviso' NOT NULL,
	"fecha" date,
	"imagen_clave" text,
	"link" text,
	"activo" boolean DEFAULT true NOT NULL,
	"orden" integer DEFAULT 0 NOT NULL,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "avisos_activo_idx" ON "avisos" USING btree ("activo");