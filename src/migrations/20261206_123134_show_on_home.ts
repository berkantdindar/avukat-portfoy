import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ADD COLUMN "show_on_home" boolean DEFAULT false;
  ALTER TABLE "_posts_v" ADD COLUMN "version_show_on_home" boolean DEFAULT false;
  ALTER TABLE "press" ADD COLUMN "show_on_home" boolean DEFAULT false;
  ALTER TABLE "faqs" ADD COLUMN "show_on_home" boolean DEFAULT false;
  CREATE INDEX "posts_show_on_home_idx" ON "posts" USING btree ("show_on_home");
  CREATE INDEX "_posts_v_version_version_show_on_home_idx" ON "_posts_v" USING btree ("version_show_on_home");
  CREATE INDEX "press_show_on_home_idx" ON "press" USING btree ("show_on_home");
  CREATE INDEX "faqs_show_on_home_idx" ON "faqs" USING btree ("show_on_home");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "posts_show_on_home_idx";
  DROP INDEX "_posts_v_version_version_show_on_home_idx";
  DROP INDEX "press_show_on_home_idx";
  DROP INDEX "faqs_show_on_home_idx";
  ALTER TABLE "posts" DROP COLUMN "show_on_home";
  ALTER TABLE "_posts_v" DROP COLUMN "version_show_on_home";
  ALTER TABLE "press" DROP COLUMN "show_on_home";
  ALTER TABLE "faqs" DROP COLUMN "show_on_home";`)
}
