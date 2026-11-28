import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "users" ADD COLUMN "permissions_blog_inner_hide" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_service_pages_hide" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_media_hide" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_demobooking_hide" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_homepage_hide" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_contact_hide" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_services_hide" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_blog_home_hide" boolean;
  ALTER TABLE "users" ADD COLUMN "permissions_academy_hide" boolean;`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "users" DROP COLUMN "permissions_blog_inner_hide";
  ALTER TABLE "users" DROP COLUMN "permissions_service_pages_hide";
  ALTER TABLE "users" DROP COLUMN "permissions_media_hide";
  ALTER TABLE "users" DROP COLUMN "permissions_demobooking_hide";
  ALTER TABLE "users" DROP COLUMN "permissions_homepage_hide";
  ALTER TABLE "users" DROP COLUMN "permissions_contact_hide";
  ALTER TABLE "users" DROP COLUMN "permissions_services_hide";
  ALTER TABLE "users" DROP COLUMN "permissions_blog_home_hide";
  ALTER TABLE "users" DROP COLUMN "permissions_academy_hide";`);
}
