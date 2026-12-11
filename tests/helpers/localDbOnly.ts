/**
 * Tests create and delete users (seedUser.ts). They must never run against the live database:
 * a "dev" / "test" account would end up in the live panel. They run only on the local Docker
 * database; when .env points at Neon, start them like this (PowerShell):
 *   $env:DATABASE_URL = 'postgres://avukat:SIFRE@127.0.0.1:5433/avukat_portfoy'; npm test
 */
export function assertLocalDatabase(): void {
  const url = process.env.DATABASE_URL || ''
  if (!/@(127\.0\.0\.1|localhost)[:/]/.test(url)) {
    throw new Error(
      'Testler yalnızca yerel Docker veritabanında çalışır; DATABASE_URL canlı veritabanını gösteriyor. ' +
        'Testleri çalıştırmadan önce bu pencerede DATABASE_URL değerini yerel adrese çevirin (tests/helpers/localDbOnly.ts).',
    )
  }
}
