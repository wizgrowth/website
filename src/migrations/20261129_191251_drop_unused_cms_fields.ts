import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "service_pages_steps" CASCADE;
  DROP TABLE "service_pages_includes" CASCADE;
  DROP TABLE "service_pages_faqs" CASCADE;
  ALTER TABLE "service_pages" DROP COLUMN "order";
  ALTER TABLE "service_pages" DROP COLUMN "h1";
  ALTER TABLE "service_pages" DROP COLUMN "h1_accent";
  ALTER TABLE "service_pages" DROP COLUMN "lead";
  ALTER TABLE "service_pages" DROP COLUMN "card";
  ALTER TABLE "service_pages" DROP COLUMN "card_cta";
  ALTER TABLE "service_pages" DROP COLUMN "honesty";
  ALTER TABLE "contact" DROP COLUMN "title";
  ALTER TABLE "homepage" DROP COLUMN "title";
  ALTER TABLE "services" DROP COLUMN "title";
  ALTER TABLE "blog_home" DROP COLUMN "title";
  ALTER TABLE "academy" DROP COLUMN "title";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "service_pages_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "service_pages_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "service_pages_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  ALTER TABLE "service_pages" ADD COLUMN "order" numeric DEFAULT 0;
  ALTER TABLE "service_pages" ADD COLUMN "h1" varchar NOT NULL;
  ALTER TABLE "service_pages" ADD COLUMN "h1_accent" varchar;
  ALTER TABLE "service_pages" ADD COLUMN "lead" varchar;
  ALTER TABLE "service_pages" ADD COLUMN "card" varchar;
  ALTER TABLE "service_pages" ADD COLUMN "card_cta" varchar DEFAULT 'Learn more';
  ALTER TABLE "service_pages" ADD COLUMN "honesty" jsonb;
  ALTER TABLE "contact" ADD COLUMN "title" varchar NOT NULL;
  ALTER TABLE "homepage" ADD COLUMN "title" varchar NOT NULL;
  ALTER TABLE "services" ADD COLUMN "title" varchar NOT NULL;
  ALTER TABLE "blog_home" ADD COLUMN "title" varchar NOT NULL;
  ALTER TABLE "academy" ADD COLUMN "title" varchar NOT NULL;
  ALTER TABLE "service_pages_steps" ADD CONSTRAINT "service_pages_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_pages_includes" ADD CONSTRAINT "service_pages_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "service_pages_faqs" ADD CONSTRAINT "service_pages_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "service_pages_steps_order_idx" ON "service_pages_steps" USING btree ("_order");
  CREATE INDEX "service_pages_steps_parent_id_idx" ON "service_pages_steps" USING btree ("_parent_id");
  CREATE INDEX "service_pages_includes_order_idx" ON "service_pages_includes" USING btree ("_order");
  CREATE INDEX "service_pages_includes_parent_id_idx" ON "service_pages_includes" USING btree ("_parent_id");
  CREATE INDEX "service_pages_faqs_order_idx" ON "service_pages_faqs" USING btree ("_order");
  CREATE INDEX "service_pages_faqs_parent_id_idx" ON "service_pages_faqs" USING btree ("_parent_id");`)
}
