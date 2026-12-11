import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// media._objectkey comes from the Vercel Blob plugin. The live database already has it, local Docker
// databases may not (the plugin used to add it only when a Blob token was set): hence IF NOT EXISTS.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "tbb_registration_no" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DROP COLUMN IF EXISTS "_objectkey";
  ALTER TABLE "site_settings" DROP COLUMN "tbb_registration_no";`)
}
