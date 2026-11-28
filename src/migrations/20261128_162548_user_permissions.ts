import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_users_role" ADD VALUE 'guest';
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'user';
  ALTER TABLE "users" ADD COLUMN "permissions_blog_inner_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_blog_inner_create" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_blog_inner_update" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_blog_inner_delete" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_service_pages_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_service_pages_create" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_service_pages_update" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_service_pages_delete" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_media_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_media_create" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_media_update" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_media_delete" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_demobooking_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_demobooking_create" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_demobooking_update" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_demobooking_delete" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_homepage_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_homepage_update" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_contact_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_contact_update" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_services_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_services_update" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_blog_home_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_blog_home_update" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_academy_read" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_academy_update" boolean;

  -- Safety net, written by hand (not generated): roles make "admin" the only role that can manage users. Accounts
  -- made before roles existed may have no role, so if the database has no admin at all, the oldest account (the
  -- first one registered) becomes the admin. When an admin already exists this changes nothing.
  UPDATE "users" SET "role" = 'admin'
  WHERE "id" = (SELECT MIN("id") FROM "users")
    AND NOT EXISTS (SELECT 1 FROM "users" WHERE "role" = 'admin');`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "users" ALTER COLUMN "role" DROP DEFAULT;
  ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE text;
  DROP TYPE "public"."enum_users_role";
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'user');
  ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE "public"."enum_users_role" USING "role"::"public"."enum_users_role";
  ALTER TABLE "users" DROP COLUMN "permissions_blog_inner_read";
  ALTER TABLE "users" DROP COLUMN "permissions_blog_inner_create";
  ALTER TABLE "users" DROP COLUMN "permissions_blog_inner_update";
  ALTER TABLE "users" DROP COLUMN "permissions_blog_inner_delete";
  ALTER TABLE "users" DROP COLUMN "permissions_service_pages_read";
  ALTER TABLE "users" DROP COLUMN "permissions_service_pages_create";
  ALTER TABLE "users" DROP COLUMN "permissions_service_pages_update";
  ALTER TABLE "users" DROP COLUMN "permissions_service_pages_delete";
  ALTER TABLE "users" DROP COLUMN "permissions_media_read";
  ALTER TABLE "users" DROP COLUMN "permissions_media_create";
  ALTER TABLE "users" DROP COLUMN "permissions_media_update";
  ALTER TABLE "users" DROP COLUMN "permissions_media_delete";
  ALTER TABLE "users" DROP COLUMN "permissions_demobooking_read";
  ALTER TABLE "users" DROP COLUMN "permissions_demobooking_create";
  ALTER TABLE "users" DROP COLUMN "permissions_demobooking_update";
  ALTER TABLE "users" DROP COLUMN "permissions_demobooking_delete";
  ALTER TABLE "users" DROP COLUMN "permissions_homepage_read";
  ALTER TABLE "users" DROP COLUMN "permissions_homepage_update";
  ALTER TABLE "users" DROP COLUMN "permissions_contact_read";
  ALTER TABLE "users" DROP COLUMN "permissions_contact_update";
  ALTER TABLE "users" DROP COLUMN "permissions_services_read";
  ALTER TABLE "users" DROP COLUMN "permissions_services_update";
  ALTER TABLE "users" DROP COLUMN "permissions_blog_home_read";
  ALTER TABLE "users" DROP COLUMN "permissions_blog_home_update";
  ALTER TABLE "users" DROP COLUMN "permissions_academy_read";
  ALTER TABLE "users" DROP COLUMN "permissions_academy_update";`);
}
