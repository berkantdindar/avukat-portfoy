<#
  Bu bilgisayardaki siteyi ve paneli (npm run dev) CANLI veritabanına (Neon) ve canlı görsel
  deposuna (Vercel Blob) bağlar. Docker artık gerekmez.

  DİKKAT: bundan sonra http://panel.localhost:3000 panelinde yapılan her değişiklik, silme dahil,
  doğrudan canlı sitededir.

  Kullanım (proje klasöründe, bir PowerShell penceresinde):
    npm run yerel-canli               -> canlıya bağlar
    npm run yerel-canli -- -Docker    -> eski hâline, yerel Docker veritabanına döner

  Sizden iki bilgi ister (ekrana yazdırılmaz):
    1) Neon bağlantı adresi : Neon > proje > Connect > Connection pooling açık > kopyala
    2) Blob anahtarı        : Vercel > Storage > avukat-medya > .env.local sekmesi > BLOB_READ_WRITE_TOKEN
  Değerler yalnızca proje klasöründeki .env dosyasına yazılır (GitHub'a gönderilmez).

  Ayrıca bir REVALIDATE_SECRET üretir ve panoya kopyalar: bu değer Vercel'e de girilir, böylece
  bu bilgisayardaki panelde yapılan kayıtlar canlı sitede hemen görünür.
#>
param(
  [switch]$Docker,
  [string]$PanelUrl = 'https://panel-avukat-portfoy.vercel.app'
)

$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

$envPath = Join-Path (Get-Location) '.env'
if (-not (Test-Path $envPath)) { throw '.env dosyası bulunamadı. Önce .env.example dosyasını .env adıyla kopyalayın.' }
$raw = [IO.File]::ReadAllText($envPath)
$newline = if ($raw.Contains("`r`n")) { "`r`n" } else { "`n" }
$lines = [Collections.Generic.List[string]]::new()
$raw.TrimEnd("`r", "`n") -split "`r?`n" | ForEach-Object { $lines.Add($_) }

function Get-EnvValue([string]$key) {
  foreach ($line in $lines) { if ($line -match "^$key=(.*)$") { return $Matches[1].Trim().Trim('"') } }
  return ''
}

function Set-EnvValue([string]$key, [string]$value) {
  for ($i = 0; $i -lt $lines.Count; $i++) {
    if ($lines[$i] -match "^$key=") { $lines[$i] = "$key=$value"; return }
  }
  $lines.Add("$key=$value")
}

function Save-Env {
  # BOM'suz: dotenv, dosya başındaki BOM'u ilk değişkenin adına katar
  [IO.File]::WriteAllText($envPath, (($lines -join $newline) + $newline), (New-Object Text.UTF8Encoding $false))
}

function Read-Secret([string]$prompt) {
  $secure = Read-Host -Prompt $prompt -AsSecureString
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr).Trim() }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}

$isLocal = { param($url) $url -match '@(127\.0\.0\.1|localhost)[:/]' }

if ($Docker) {
  $dockerUrl = Get-EnvValue 'DOCKER_DATABASE_URL'
  if (-not $dockerUrl) { throw '.env içinde kayıtlı bir Docker adresi (DOCKER_DATABASE_URL) yok; DATABASE_URL değerini .env.example dosyasındaki gibi elle yazın.' }
  Set-EnvValue 'DATABASE_URL' $dockerUrl
  Set-EnvValue 'BLOB_READ_WRITE_TOKEN' ''
  Set-EnvValue 'LIVE_PANEL_URL' ''
  Save-Env
  Write-Host "`nBu bilgisayar yeniden yerel Docker veritabanını kullanıyor." -ForegroundColor Green
  Write-Host 'Docker Desktop açık olmalı. Çalışan npm run dev varsa kapatıp yeniden başlatın.'
  exit 0
}

# Docker adresini saklar, -Docker ile geri dönülebilsin
$current = Get-EnvValue 'DATABASE_URL'
if ((& $isLocal $current) -and -not (Get-EnvValue 'DOCKER_DATABASE_URL')) { Set-EnvValue 'DOCKER_DATABASE_URL' $current }

$pasted = Read-Secret 'Neon bağlantı adresi (postgresql://...)'
# Neon'un Connect penceresinden adres yerine bir kod parçası (DATABASE_URL=..., psql '...') kopyalanmış olabilir
$found = [regex]::Match($pasted, "postgres(ql)?://[^\s'`"]+")
if (-not $found.Success) {
  $hint = if ($pasted.Length -eq 0) { 'hiçbir şey yapıştırılmadı (sağ tıklayın ya da Ctrl+Shift+V ile deneyin)' } else { "$($pasted.Length) karakter geldi" }
  throw "Bu bir Neon bağlantı adresine benzemiyor: $hint."
}
$neonUrl = $found.Value
if (& $isLocal $neonUrl) { throw 'Bu adres bu bilgisayardaki Docker veritabanını gösteriyor; Neon adresini girin.' }
if ($neonUrl -notmatch 'sslmode=') { $neonUrl += ($(if ($neonUrl.Contains('?')) { '&' } else { '?' }) + 'sslmode=require') }

$pasted = Read-Secret 'Vercel Blob anahtarı (vercel_blob_rw_...)'
$found = [regex]::Match($pasted, 'vercel_blob_rw_[A-Za-z0-9_]+')
if (-not $found.Success) {
  $hint = if ($pasted.Length -eq 0) { 'hiçbir şey yapıştırılmadı' } elseif ($pasted -match 'postgres(ql)?://') { 'yine Neon adresi yapıştırıldı' } else { "$($pasted.Length) karakter geldi" }
  throw "Bu bir Vercel Blob anahtarına benzemiyor ($hint). vercel_blob_rw_ ile başlayan değeri kopyalayın."
}

# mevcut anahtar korunur: Vercel'e girilen değerle aynı kalmalı
$secret = Get-EnvValue 'REVALIDATE_SECRET'
$newSecret = $secret.Length -lt 32
if ($newSecret) {
  $bytes = New-Object byte[] 48
  [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  $secret = [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_')
}

Set-EnvValue 'DATABASE_URL' $neonUrl
Set-EnvValue 'BLOB_READ_WRITE_TOKEN' $found.Value
Set-EnvValue 'REVALIDATE_SECRET' $secret
Set-EnvValue 'LIVE_PANEL_URL' $PanelUrl.TrimEnd('/')
Save-Env

Write-Host "`nBu bilgisayar artık canlı veritabanını ve canlı görsel deposunu kullanıyor." -ForegroundColor Green
Write-Host 'http://panel.localhost:3000 panelinde yapılan her değişiklik doğrudan canlı sitededir.' -ForegroundColor Yellow
Write-Host 'Çalışan npm run dev varsa kapatıp yeniden başlatın.'

if ($newSecret) {
  Set-Clipboard -Value $secret
  Write-Host "`nSon adım (bir kez): REVALIDATE_SECRET değeri panoya kopyalandı." -ForegroundColor Cyan
  Write-Host '  1) Vercel > proje > Settings > Environment Variables > Add'
  Write-Host '     Key: REVALIDATE_SECRET   Value: Ctrl+V   Environment: Production > Save'
  Write-Host "  2) GitHub > Actions > Vercel'e yayınla > Run workflow"
  Write-Host 'Bu yapılmazsa buradaki kayıtlar canlı sitede hemen değil, en geç bir saat içinde görünür.'
}
