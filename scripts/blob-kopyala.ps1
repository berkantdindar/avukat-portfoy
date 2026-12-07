<#
  Görselleri eski Vercel hesabındaki Blob deposundan yeni hesaptakine kopyalar.
  Site yeni bir Vercel hesabında baştan kurulduğunda bir kez çalıştırılır.

  Kullanım (proje klasöründe, bir PowerShell penceresinde):
    npm run blob-kopyala

  İki anahtar sorar (ekrana yazdırılmaz, hiçbir dosyaya kaydedilmez):
    1) ESKİ hesap: Vercel > Storage > avukat-medya > .env.local sekmesi > BLOB_READ_WRITE_TOKEN
    2) YENİ hesap: aynı yer, yeni hesapta açtığınız depo

  Eski depodan hiçbir şey silinmez. Tekrar çalıştırmak güvenlidir: kopyalanmış dosyalar atlanır.
#>
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

function Read-Secret([string]$prompt) {
  $secure = Read-Host -Prompt $prompt -AsSecureString
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr).Trim() }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}

# anahtarın yerine "BLOB_READ_WRITE_TOKEN=..." satırının tamamı kopyalanmış olabilir: içindeki anahtar alınır
function Find-Token([string]$pasted, [string]$which) {
  $found = [regex]::Match($pasted, 'vercel_blob_rw_[A-Za-z0-9_]+')
  if (-not $found.Success) {
    throw "$which hesabın anahtarı 'vercel_blob_rw_' ile başlamalı. Vercel > Storage > depo > .env.local sekmesinden kopyalayın."
  }
  return $found.Value
}

$env:BLOB_FROM_TOKEN = Find-Token (Read-Secret 'ESKİ hesabın Blob anahtarı') 'Eski'
$env:BLOB_TO_TOKEN = Find-Token (Read-Secret 'YENİ hesabın Blob anahtarı') 'Yeni'

Write-Host "`nGörseller kopyalanıyor..." -ForegroundColor Cyan
node scripts/copy-blob.mjs
$code = $LASTEXITCODE
Remove-Item Env:BLOB_FROM_TOKEN, Env:BLOB_TO_TOKEN
if ($code -ne 0) { throw 'Bazı dosyalar kopyalanamadı. Betiği yeniden çalıştırabilirsiniz; kopyalanmış olanlar atlanır.' }

Write-Host "`nTamamlandı. Yeni sitede portre ve diğer görseller açılıyorsa işlem bitti." -ForegroundColor Green
