<#
  Siteyi production modunda başlatır ve geçici, paylaşılabilir bir Cloudflare linki açar.

  Kullanım (proje klasöründe, bir PowerShell penceresinde):
    npm run tunel             -> mevcut derlemeyle başlatır
    npm run tunel -- -Build   -> önce yeniden derler (kod/tasarım değiştiyse bunu kullanın)

  Kapatmak için bu pencerede Ctrl+C. Pencere kapanınca link de çalışmaz.
  Yönetim paneli bu linkten açılmaz; panel yalnızca bu bilgisayarda http://panel.localhost:3000 adresindedir.
#>
param(
  [switch]$Build,
  [int]$Port = 3001
)

$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

# cloudflared: PATH'te yoksa varsayılan kurulum yolunu dene
$cloudflared = (Get-Command cloudflared -ErrorAction SilentlyContinue)
if ($cloudflared) { $cloudflared = $cloudflared.Source }
elseif (Test-Path 'C:\Program Files (x86)\cloudflared\cloudflared.exe') { $cloudflared = 'C:\Program Files (x86)\cloudflared\cloudflared.exe' }
else { throw 'cloudflared bulunamadı. Kurmak için: winget install --id Cloudflare.cloudflared' }

# .env yerel Docker veritabanını gösteriyorsa onu başlatır; canlı veritabanında (npm run yerel-canli)
# Docker gerekmez
$dbLine = Select-String -Path '.env' -Pattern '^DATABASE_URL=' | Select-Object -First 1
if ($dbLine -and $dbLine.Line -match '@(127\.0\.0\.1|localhost)[:/]') {
  Write-Host '1/3  Veritabanı başlatılıyor (Docker Desktop açık olmalı)...' -ForegroundColor Cyan
  docker compose up -d | Out-Null
  if ($LASTEXITCODE -ne 0) { throw 'Veritabanı başlatılamadı. Docker Desktop açık mı?' }
} else {
  Write-Host '1/3  Canlı veritabanı kullanılıyor (Docker gerekmez).' -ForegroundColor Cyan
}

if ($Build -or -not (Test-Path '.next\BUILD_ID')) {
  Write-Host '2/3  Site derleniyor (birkaç dakika sürebilir)...' -ForegroundColor Cyan
  npm run build
  if ($LASTEXITCODE -ne 0) { throw 'Derleme başarısız oldu.' }
} else {
  Write-Host '2/3  Mevcut derleme kullanılıyor (değişiklik yaptıysanız: npm run tunel -- -Build)' -ForegroundColor Cyan
}

Write-Host "3/3  Site $Port portunda başlatılıyor..." -ForegroundColor Cyan
$server = Start-Process -FilePath 'npm.cmd' -ArgumentList 'run', 'start', '--', '-p', "$Port" -PassThru -WindowStyle Hidden

try {
  $ready = $false
  for ($i = 0; $i -lt 60; $i++) {
    try { Invoke-WebRequest "http://localhost:$Port" -UseBasicParsing -TimeoutSec 3 | Out-Null; $ready = $true; break }
    catch { Start-Sleep -Seconds 1 }
  }
  if (-not $ready) { throw "Site $Port portunda açılmadı. Port başka bir program tarafından kullanılıyor olabilir: npm run tunel -- -Port 3002" }

  Write-Host ''
  Write-Host 'Birkaç saniye içinde aşağıda  https://....trycloudflare.com  ile biten bir link çıkacak.' -ForegroundColor Yellow
  Write-Host 'O linki paylaşın. Kapatmak için Ctrl+C.' -ForegroundColor Yellow
  Write-Host ''
  & $cloudflared tunnel --no-autoupdate --url "http://localhost:$Port"
}
finally {
  # stop the site server (and its child node process)
  taskkill /PID $server.Id /T /F 2>$null | Out-Null
  Write-Host 'Site ve tünel kapatıldı.' -ForegroundColor Cyan
}
