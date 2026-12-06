<#
  Aralık 2026 içerik güncellemesini (çalışma alanları, sık sorulan sorular, basında, hakkımda) canlı veritabanına (Neon) uygular.

  Kullanım (proje klasöründe, bir PowerShell penceresinde):
    npm run canli-guncelle

  Sizden Neon bağlantı adresini ister (ekrana yazdırılmaz, hiçbir dosyaya kaydedilmez):
    Neon > proje > Connect > "Connection string" (postgresql://… ile başlar)

  Ne yapar:
    1) Veritabanını kodla aynı sürüme getirir (payload migrate; yeni simgeler için)
    2) scripts/update-faqs-2026-12.ts betiğini çalıştırır: yeni alanlar, Gayrimenkul düzeltmesi ve yeni sorular.
    3) scripts/update-press.ts betiğini çalıştırır: örnek basın kayıtlarını kaldırır, gerçek haberleri ekler.
    4) scripts/update-about-hemad.ts betiğini çalıştırır: Hakkımda metnine ve kariyer listesine HEMAD görevini ekler.
    Panelde değiştirdiğiniz içeriğin üzerine yazmaz; tekrar çalıştırmak bir şey değiştirmez.
#>
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

function Read-Secret([string]$prompt) {
  $secure = Read-Host -Prompt $prompt -AsSecureString
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr).Trim() }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}

$pasted = Read-Secret 'Neon bağlantı adresi (postgresql://...)'
# adres yerine bir kod parçası kopyalanmış olabilir (DATABASE_URL=..., psql '...'): içindeki adres alınır
$found = [regex]::Match($pasted, "postgres(ql)?://[^\s'`"]+")
if (-not $found.Success) {
  $hint = if ($pasted.Length -eq 0) { 'hiçbir şey yapıştırılmadı (sağ tıkla ya da Ctrl+Shift+V ile deneyin)' } else { "$($pasted.Length) karakter geldi" }
  throw "Bu bir Neon bağlantı adresine benzemiyor: $hint. Neon > Connect penceresinde 'postgresql://' ile başlayan adresi kopyalayın."
}
$neonUrl = $found.Value
if ($neonUrl -notmatch 'sslmode=') { $neonUrl += ($(if ($neonUrl.Contains('?')) { '&' } else { '?' }) + 'sslmode=require') }

# bu pencere için geçerli; .env dosyasındaki yerel ayarların önüne geçer
$env:DATABASE_URL = $neonUrl

Write-Host "`n1/4  Veritabanı güncelleniyor..." -ForegroundColor Cyan
npx payload migrate
if ($LASTEXITCODE -ne 0) { throw 'Veritabanı güncellenemedi; içerikte değişiklik yapılmadı.' }

Write-Host "`n2/4  Çalışma alanları ve sorular güncelleniyor..." -ForegroundColor Cyan
npx payload run scripts/update-faqs-2026-12.ts
if ($LASTEXITCODE -ne 0) { throw 'Güncelleme tamamlanamadı. Sorunu giderdikten sonra betiği yeniden çalıştırabilirsiniz; yapılmış adımlar tekrarlanmaz.' }

Write-Host "`n3/4  Basın haberleri güncelleniyor..." -ForegroundColor Cyan
npx payload run scripts/update-press.ts
if ($LASTEXITCODE -ne 0) { throw 'Basın haberleri güncellenemedi. Betiği yeniden çalıştırabilirsiniz; yapılmış adımlar tekrarlanmaz.' }

Write-Host "`n4/4  Hakkımda sayfası güncelleniyor..." -ForegroundColor Cyan
npx payload run scripts/update-about-hemad.ts
if ($LASTEXITCODE -ne 0) { throw 'Hakkımda sayfası güncellenemedi. Betiği yeniden çalıştırabilirsiniz; yapılmış adımlar tekrarlanmaz.' }

Write-Host "`nTamamlandı. Sitede en geç bir saat içinde görünür; hemen görmek için panelde herhangi bir soruyu açıp Kaydet'e basın." -ForegroundColor Green
