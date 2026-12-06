import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_practice_areas_icon" ADD VALUE 'key';
  ALTER TYPE "public"."enum_practice_areas_icon" ADD VALUE 'laptop';
  ALTER TYPE "public"."enum_practice_areas_icon" ADD VALUE 'lightbulb';
  ALTER TYPE "public"."enum_practice_areas_icon" ADD VALUE 'card';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "practice_areas" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "practice_areas" ALTER COLUMN "icon" SET DEFAULT 'scale'::text;
  DROP TYPE "public"."enum_practice_areas_icon";
  CREATE TYPE "public"."enum_practice_areas_icon" AS ENUM('scale', 'family', 'heart', 'briefcase', 'gavel', 'house', 'landmark', 'company', 'apartment', 'scroll', 'handshake', 'shield', 'umbrella', 'person', 'file', 'coins', 'car', 'health', 'globe');
  ALTER TABLE "practice_areas" ALTER COLUMN "icon" SET DEFAULT 'scale'::"public"."enum_practice_areas_icon";
  ALTER TABLE "practice_areas" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_practice_areas_icon" USING "icon"::"public"."enum_practice_areas_icon";`)
}
