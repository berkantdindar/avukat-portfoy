<#
  Yereldeki içeriği (yazılar, alanlar, sorular, site bilgileri, panel hesabı) canlı veritabanına
  (Neon) BİR KEZ kopyalar, ardından portre gibi görselleri Vercel Blob'a yükler.

  Kullanım (proje klasöründe, bir PowerShell penceresinde):
    npm run neon-aktar

  Sizden iki bilgi ister (ekrana yazdırılmaz, hiçbir dosyaya kaydedilmez):
    1) Neon bağlantı adresi  : Neon > proje > Connect > "Connection string" (postgresql://… ile başlar)
    2) Vercel Blob anahtarı  : Vercel > proje > Storage > Blob > ".env.local" sekmesindeki
                               BLOB_READ_WRITE_TOKEN değeri (vercel_blob_rw_… ile başlar)

  Ne yapar:
    1) Neon'da tablolar yoksa kurar (payload migrate)
    2) Neon boşsa yerel verileri kopyalar; içerik varsa DURUR (canlıdaki değişiklikler ezilmesin diye)
    3) /media klasöründeki görselleri Blob'a yükler

  Gereken: Docker'da avukat-postgres konteyneri çalışıyor olmalı (yerel veritabanı).
#>
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

function Read-Secret([string]$prompt) {
  $secure = Read-Host -Prompt $prompt -AsSecureString
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr).Trim() }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}

$container = 'avukat-postgres'
$running = docker ps --filter "name=^$container$" --format '{{.Names}}'
if ($running -ne $container) { throw "Yerel veritabanı konteyneri ($container) çalışmıyor. Önce: docker compose up -d" }

$pasted = Read-Secret 'Neon bağlantı adresi (postgresql://...)'
# Neon'un Connect penceresinden adres yerine bir kod parçası kopyalanmış olabilir
# (DATABASE_URL=..., psql '...'): içindeki adres alınır
$found = [regex]::Match($pasted, "postgres(ql)?://[^\s'`"]+")
if (-not $found.Success) {
  $hint = if ($pasted.Length -eq 0) { 'hiçbir şey yapıştırılmadı (sağ tıkla ya da Ctrl+Shift+V ile deneyin)' } else { "$($pasted.Length) karakter geldi, başı: '$($pasted.Substring(0, [Math]::Min(10, $pasted.Length)))...'" }
  throw "Bu bir Neon bağlantı adresine benzemiyor: $hint. Neon > Connect penceresinde 'postgresql://' ile başlayan adresi kopyalayın."
}
$neonUrl = $found.Value
if ($neonUrl -notmatch 'sslmode=') { $neonUrl += ($(if ($neonUrl.Contains('?')) { '&' } else { '?' }) + 'sslmode=require') }
$pasted = Read-Secret 'Vercel Blob anahtarı (vercel_blob_rw_...)'
# BLOB_READ_WRITE_TOKEN="..." satırı kopyalanmışsa da içindeki anahtar alınır
$found = [regex]::Match($pasted, 'vercel_blob_rw_[A-Za-z0-9_]+')
if (-not $found.Success) {
  $hint = if ($pasted.Length -eq 0) { 'hiçbir şey yapıştırılmadı' }
    elseif ($pasted -match 'postgres(ql)?://') { 'yine Neon adresi yapıştırıldı, panoda hâlâ o duruyor' }
    else { "$($pasted.Length) karakter geldi" }
  throw "Bu bir Vercel Blob anahtarına benzemiyor ($hint). vercel_blob_rw_ ile başlayan değeri kopyalayın."
}
$blobToken = $found.Value

# bu pencere için geçerli; .env dosyasındaki yerel ayarların önüne geçer
$env:DATABASE_URL = $neonUrl
$env:BLOB_READ_WRITE_TOKEN = $blobToken

Write-Host "`n1/3  Canlı veritabanında tablolar kuruluyor..." -ForegroundColor Cyan
npx payload migrate
if ($LASTEXITCODE -ne 0) { throw 'Tablolar kurulamadı.' }

Write-Host "`n2/3  Yerel içerik kopyalanıyor..." -ForegroundColor Cyan
# Neon'da içerik varsa durdur: bu betik yalnızca ilk kurulum için
$existing = docker exec -e TARGET_URL=$neonUrl $container sh -c 'psql "$TARGET_URL" -tAc "select (select count(*) from posts) + (select count(*) from practice_areas) + (select count(*) from users)"'
if ($LASTEXITCODE -ne 0) { throw 'Neon veritabanına bağlanılamadı.' }
if ([int]$existing -gt 0) {
  throw "Canlı veritabanında zaten içerik var ($existing kayıt). Üzerine yazılmasın diye kopyalama yapılmadı."
}
# döküm ve yükleme konteynerin içinde yapılır: Türkçe karakterler PowerShell'den geçip bozulmaz.
# oturumlar, panel tercihleri, kilitler ve migration kayıtları kopyalanmaz.
$copy = @'
set -e
pg_dump -U avukat -d avukat_portfoy --data-only --no-owner --no-privileges \
  --exclude-table-data=payload_migrations \
  --exclude-table-data=users_sessions \
  --exclude-table-data='payload_preferences*' \
  --exclude-table-data='payload_locked_documents*' \
  | psql "$TARGET_URL" -v ON_ERROR_STOP=1 --single-transaction -q
'@
docker exec -e TARGET_URL=$neonUrl $container sh -c ($copy -replace "`r", '')
if ($LASTEXITCODE -ne 0) { throw 'Kopyalama başarısız oldu; canlı veritabanında değişiklik yapılmadı (tek işlem olarak geri alındı).' }

Write-Host "`n3/3  Görseller Vercel Blob'a yükleniyor..." -ForegroundColor Cyan
npx payload run scripts/upload-media.ts
if ($LASTEXITCODE -ne 0) { throw 'Görseller yüklenemedi. Veriler kopyalandı; bu adımı tekrar denemek için: npx payload run scripts/upload-media.ts' }

Write-Host "`nTamamlandı. Canlı panelde, yereldeki kullanıcı adı ve şifreyle giriş yapabilirsiniz." -ForegroundColor Green
Write-Host 'Bundan sonra içerik canlı panelden düzenlenir; bu betiği tekrar çalıştırmayın.'
