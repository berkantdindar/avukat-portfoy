<#
  Canlı veritabanını (Neon) bir Neon hesabından başka bir Neon hesabına BİREBİR kopyalar:
  tablolar, içerik, panel hesabı, sorular, hepsi. Eski veritabanında hiçbir şey değişmez.

  Kullanım (proje klasöründe, bir PowerShell penceresinde):
    npm run neon-tasi

  Sizden iki adres ister (ekrana yazdırılmaz, hiçbir dosyaya kaydedilmez):
    1) ESKİ Neon hesabının bağlantı adresi (postgresql://… ile başlar)
    2) YENİ Neon hesabının bağlantı adresi
  İkisi de: Neon > proje > Connect > adresin yanındaki kopyala simgesi.

  Ne yapar:
    1) İki veritabanına da bağlanır, sürümleri karşılaştırır
    2) Yeni veritabanı boş değilse DURUR (yanlışlıkla üzerine yazılmasın diye)
    3) Eski veritabanının tam kopyasını alıp yeniye yükler (tek işlem: hata olursa yeni boş kalır)
    4) Her tablodaki kayıt sayısını iki tarafta karşılaştırır

  Gereken: Docker Desktop açık olmalı (PostgreSQL araçları onun içinde çalışır).
#>
$ErrorActionPreference = 'Continue'
Set-Location (Join-Path $PSScriptRoot '..')

function Read-Secret([string]$prompt) {
  $secure = Read-Host -Prompt $prompt -AsSecureString
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr).Trim() }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}

function Stop-Script([string]$message) {
  Write-Host "`n$message" -ForegroundColor Red
  Remove-Item Env:SRC_URL, Env:DST_URL, Env:MODE -ErrorAction SilentlyContinue
  exit 1
}

# Neon'un Connect penceresinden adres yerine bir kod parçası (DATABASE_URL=..., psql '...') kopyalanmış
# olabilir: içindeki adres alınır. Kopyalama için havuzlu (-pooler) adres yerine doğrudan adres kullanılır.
function Read-NeonUrl([string]$prompt) {
  $pasted = Read-Secret $prompt
  $found = [regex]::Match($pasted, "postgres(ql)?://[^\s'`"]+")
  if (-not $found.Success) {
    $hint = if ($pasted.Length -eq 0) { 'hiçbir şey yapıştırılmadı (sağ tıklayın ya da Ctrl+Shift+V ile deneyin)' } else { "$($pasted.Length) karakter geldi" }
    Stop-Script "Bu bir Neon bağlantı adresine benzemiyor: $hint. Neon > Connect penceresinde 'postgresql://' ile başlayan adresi kopyalayın."
  }
  $url = $found.Value -replace '-pooler\.', '.'
  if ($url -notmatch 'sslmode=') { $url += ($(if ($url.Contains('?')) { '&' } else { '?' }) + 'sslmode=require') }
  return $url
}

# Konteynerde çalışan kabuk betiği.
# Çıkış kodları aşağıda Türkçe mesajlara çevrilir.
$shell = @'
set -eu
set -o pipefail
q="select format('select %L, count(*) from public.%I;', tablename, tablename) from pg_tables where schemaname = 'public' order by tablename"
counts() { psql "$1" -X -tA -v ON_ERROR_STOP=1 -c "$q" | psql "$1" -X -tA -F ' ' -v ON_ERROR_STOP=1; }
tables() { psql "$1" -X -tA -c "select count(*) from pg_tables where schemaname = 'public'"; }
if [ "$MODE" = check ]; then
  src=$(psql "$SRC_URL" -X -tA -c 'show server_version_num') || exit 12
  dst=$(psql "$DST_URL" -X -tA -c 'show server_version_num') || exit 13
  srctables=$(tables "$SRC_URL") || exit 12
  dsttables=$(tables "$DST_URL") || exit 13
  echo "$((src / 10000)) $((dst / 10000)) $srctables $dsttables"
  exit 0
fi
pg_dump "$SRC_URL" -Fc --no-owner --no-privileges \
  | pg_restore --no-owner --no-privileges --single-transaction --exit-on-error -d "$DST_URL" || exit 20
counts "$SRC_URL" > /tmp/old || exit 30
counts "$DST_URL" > /tmp/new || exit 30
if ! diff /tmp/old /tmp/new; then exit 31; fi
echo "$(wc -l < /tmp/old) $(awk '{ s += $2 } END { print s + 0 }' /tmp/old)"
exit 0
'@ -replace "`r", ''

function Invoke-Pg([string]$image, [string]$mode) {
  $env:MODE = $mode
  # betik konteynere dosya olarak verilir: PowerShell boruya yazarken satır sonlarını ve ilk baytı bozuyor.
  # dosyada adres yok, adresler ortam değişkeniyle geçer (komut satırına yazılmaz)
  $file = Join-Path ([IO.Path]::GetTempPath()) "neon-tasi-$PID.sh"
  [IO.File]::WriteAllText($file, $shell, (New-Object Text.UTF8Encoding $false))
  try { docker run --rm -e SRC_URL -e DST_URL -e MODE -v "${file}:/neon-tasi.sh:ro" $image sh /neon-tasi.sh }
  finally { Remove-Item $file -ErrorAction SilentlyContinue }
}

docker info *> $null
if ($LASTEXITCODE -ne 0) {
  Stop-Script 'Docker çalışmıyor. Başlat menüsünden Docker Desktop''ı açın, sol altta "Engine running" yazınca betiği yeniden çalıştırın.'
}

$env:SRC_URL = Read-NeonUrl 'ESKİ Neon hesabının bağlantı adresi (postgresql://...)'
$env:DST_URL = Read-NeonUrl 'YENİ Neon hesabının bağlantı adresi (postgresql://...)'
$hostOf = { param($u) ([regex]::Match($u, '@([^/:?]+)')).Groups[1].Value }
if ((& $hostOf $env:SRC_URL) -eq (& $hostOf $env:DST_URL)) {
  Stop-Script 'İki adres aynı veritabanını gösteriyor. Önce eski hesabın, sonra yeni hesabın adresini girin.'
}

Write-Host "`n1/3  Veritabanlarına bağlanılıyor..." -ForegroundColor Cyan
docker pull -q postgres:17-alpine *> $null
$check = Invoke-Pg 'postgres:17-alpine' 'check'
switch ($LASTEXITCODE) {
  0 { }
  12 { Stop-Script 'ESKİ veritabanına bağlanılamadı. Eski hesabın adresini Neon > Connect penceresinden yeniden kopyalayın.' }
  13 { Stop-Script 'YENİ veritabanına bağlanılamadı. Yeni hesabın adresini Neon > Connect penceresinden yeniden kopyalayın.' }
  default { Stop-Script "Bağlantı denetimi başarısız oldu (kod $LASTEXITCODE)." }
}
$srcMajor, $dstMajor, $srcTables, $dstTables = ("$check".Trim() -split '\s+') | ForEach-Object { [int]$_ }
Write-Host "     Eski: PostgreSQL $srcMajor, $srcTables tablo.  Yeni: PostgreSQL $dstMajor, $dstTables tablo."

if ($srcTables -eq 0) { Stop-Script 'ESKİ veritabanında hiç tablo yok. Adresleri ters girmiş olabilirsiniz: önce eski, sonra yeni hesabın adresi.' }
if ($dstTables -gt 0) { Stop-Script "YENİ veritabanında zaten $dstTables tablo var. Üzerine yazılmasın diye durduruldu. Yeni hesapta boş bir proje açıp onun adresini girin." }
if ($dstMajor -lt $srcMajor) { Stop-Script "Yeni veritabanının sürümü (PostgreSQL $dstMajor) eskisinden ($srcMajor) düşük. Yeni hesapta projeyi PostgreSQL $srcMajor ile yeniden oluşturun." }

Write-Host "`n2/3  Veriler kopyalanıyor..." -ForegroundColor Cyan
# döküm araçları kaynak veritabanıyla aynı sürümde olmalı: daha yeni pg_dump, eski sunucunun
# tanımadığı ayarlar yazar (ör. 17'deki transaction_timeout, 16'da hata verir)
$image = "postgres:$srcMajor-alpine"
docker pull -q $image *> $null
$result = Invoke-Pg $image 'copy'
switch ($LASTEXITCODE) {
  0 { }
  20 { Stop-Script 'Kopyalama başarısız oldu. Yeni veritabanı boş bırakıldı (tek işlem olarak geri alındı); eski veritabanında değişiklik yok.' }
  31 { $result | Write-Host; Stop-Script 'Kopyalama bitti ama iki taraftaki kayıt sayıları tutmuyor (yukarıdaki satırlar). Kopyalama sırasında panelde değişiklik yapıldıysa bu normaldir: yeni hesapta projeyi silip boş bir proje açın, panele dokunmadan betiği yeniden çalıştırın.' }
  default { Stop-Script "Kayıt sayıları karşılaştırılamadı (kod $LASTEXITCODE)." }
}
$tableCount, $rowCount = ("$result".Trim() -split '\s+')

Write-Host "`n3/3  Denetlendi: $tableCount tablonun hepsinde kayıt sayıları aynı (toplam $rowCount kayıt)." -ForegroundColor Cyan
Remove-Item Env:SRC_URL, Env:DST_URL, Env:MODE -ErrorAction SilentlyContinue

Write-Host "`nTamamlandı. Şimdi Vercel'de DATABASE_URL değerini yeni hesabın adresiyle değiştirip yeniden yayınlayın." -ForegroundColor Green
Write-Host 'O ana kadar panelde değişiklik yapmayın: eski veritabanına yazılır ve yeniye geçmez.'
