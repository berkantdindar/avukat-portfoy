# Yayına alma: Vercel + Neon

Site **Vercel**'de (Hobby planı), veritabanı **Neon**'da, görseller **Vercel Blob**'da çalışır.
Alan adı en sonda bağlanır; o zamana kadar site Vercel'in verdiği adreslerde, Google'a kapalı
olarak test edilir.

Sunucular Frankfurt'ta durur (`vercel.json` → `fra1`, Neon'da *AWS Europe Central 1*): Türkiye'ye
en yakın bölge, ve sitenin sunucusu ile veritabanı aynı yerde olunca sayfalar hızlı açılır.

---

## 1. Kodu GitHub'a gönderin

Vercel siteyi GitHub'daki `berkantdindar/avukat-portfoy` deposundan derler. Yereldeki son
değişikliklerin commit edilip `main` dalına push edilmiş olması gerekir. Bundan sonra `main`'e
her push siteyi kendiliğinden yeniden yayınlar.

## 2. Neon: veritabanını oluşturun

1. <https://neon.com> adresinde **GitHub hesabınızla** kaydolun.
2. **New project**:
   - Project name: `avukat-portfoy`
   - Postgres version: önerileni bırakın
   - Region: **AWS Europe Central 1 (Frankfurt)**
3. Proje açılınca **Connect** düğmesine basın, **Connection pooling** açık olsun ve
   `postgresql://…` ile başlayan adresi kopyalayın. Bu adres **gizlidir** (şifre içerir): bir
   yere yapıştırmanız gereken iki yer var, Vercel (adım 3) ve aktarma betiği (adım 5).
4. **Sunucu gücü:** **Branches** → `production` → **Computes** → **Edit** → boyut aralığı
   **en az 0.25 CU, en çok 2 CU** olsun (genelde varsayılan budur) → **Save**. Normalde 0.25'te
   çalışır, yük gelince kendiliğinden büyür, yük bitince küçülür. Boşta kalınca 5 dakikada
   uykuya geçer; site sayfaları önbellekten verdiği için çoğu ziyarette veritabanı hiç uyanmaz.
   Ücretsiz plan ayda 100 CU-saat verir: ayda bir **Billing / Usage** ekranından harcamaya göz
   atın; hızlı tükeniyorsa üst sınırı 1 CU'ya indirin.

## 3. Vercel: projeyi oluşturun

1. <https://vercel.com> adresinde **GitHub hesabınızla** kaydolun (Hobby planı).
2. **Add New… → Project** → `avukat-portfoy` deposunu seçin → **Import**.
   Framework *Next.js* olarak kendiliğinden tanınır; derleme komutu `vercel.json`'da hazır.
3. **Deploy**'a basmadan önce **Environment Variables** bölümüne şunları ekleyin:

   | Ad | Değer |
   |---|---|
   | `DATABASE_URL` | Neon'dan kopyaladığınız adres |
   | `PAYLOAD_SECRET` | Uzun, rastgele bir değer, aşağıdaki komutla üretin. Yereldekinden farklı olsun. |
   | `NEXT_PUBLIC_SITE_URL` | Şimdilik boş bırakın, adım 4'te doldurulacak |
   | `ADMIN_HOST` | Şimdilik boş bırakın, adım 4'te doldurulacak |

   Rastgele anahtar üretmek için (PowerShell):

   ```powershell
   node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
   ```

4. **Deploy**. İlk derlemede Neon'daki tablolar kendiliğinden kurulur (`npm run ci` →
   `payload migrate`). Site şimdilik boş açılır, içerik adım 5'te gelecek.

## 4. Vercel: görsel deposu ve iki adres

**Görsel deposu (Blob):** Proje → **Storage** → **Create** → **Blob** → ad: `avukat-medya` →
projeye bağlayın. `BLOB_READ_WRITE_TOKEN` değişkeni kendiliğinden eklenir.

**İki adres:** Panel ana siteden adrese göre ayrılır, bu yüzden iki adres gerekir. Alan adı
bağlanana kadar ikisi de Vercel adresi olur:

1. Proje → **Settings → Domains**. Vercel'in verdiği adres orada yazar
   (ör. `avukat-portfoy.vercel.app`). Bu **ana site**.
2. **Add Domain** → `avukat-portfoy-panel.vercel.app` gibi, sonu `.vercel.app` olan ikinci bir
   ad yazın (boşta olan bir ad seçin). Bu **panel**.
3. **Settings → Environment Variables**'da:
   - `NEXT_PUBLIC_SITE_URL` = `https://avukat-portfoy.vercel.app` (ana site, başında https://)
   - `ADMIN_HOST` = `avukat-portfoy-panel.vercel.app` (panel, https:// **olmadan**)
4. **Deployments** → en üstteki → **⋯ → Redeploy**. Değişkenler ancak yeni derlemede geçerli olur.

`ALLOW_INDEXING` değişkenini **eklemeyin**. O eklenene kadar site Google'a kapalıdır.

**Yapay zekâ botlarını kapatın:** Proje → **Firewall** → **Bot Management** → **AI Bots** →
**Block** → kaydedin. İçerik toplayan yapay zekâ tarayıcıları ücretsiz kotayı boşuna harcamasın
diye. Google, Bing ve WhatsApp gibi arama ve önizleme botları bundan etkilenmez.

## 5. Yereldeki içeriği canlıya aktarın (bir kez)

Bilgisayarınızda, Docker'daki yerel veritabanı çalışırken, proje klasöründe:

```powershell
npm run neon-aktar
```

Betik iki şey sorar: Neon adresi ve Blob anahtarı. Blob anahtarını Vercel → Storage →
`avukat-medya` → **.env.local** sekmesinde `BLOB_READ_WRITE_TOKEN` olarak bulursunuz. Ardından:

1. Tabloları denetler.
2. Yazıları, çalışma alanlarını, soruları, site bilgilerini ve panel hesabını kopyalar.
3. Portre gibi görselleri Blob'a yükler.

Neon'da içerik varsa durur, böylece canlıdaki değişiklikler yanlışlıkla ezilmez.
**Bundan sonra içerik yalnızca canlı panelden düzenlenir.** Yereldeki değişiklikler canlıya
kendiliğinden geçmez.

Betik bitince Vercel → **Deployments** → en üstteki → **⋯ → Redeploy**. Sayfalar ilk derlemede
boş veritabanıyla hazırlandı; yeniden derleme onları aktarılan içerikle yeniler. Panelden yapılan
değişiklikler sayfaları zaten kendiliğinden yeniler, bu yalnızca aktarmadan sonra bir kez gerekir.

## 6. Test

- [ ] `https://avukat-portfoy.vercel.app` açılıyor; Türkçe ve İngilizce sayfalar, yazılar,
      çalışma alanları, SSS ve portre görünüyor.
- [ ] Ana sitede `/admin` adresi **404** veriyor.
- [ ] `https://avukat-portfoy-panel.vercel.app` giriş ekranını açıyor; yereldeki kullanıcı adı ve
      şifreyle giriş yapılıyor.
- [ ] Panelde bir metni değiştirip kaydedin: birkaç saniye içinde sitede görünmeli.
- [ ] Panelden yeni bir görsel yükleyin: sitede açılmalı (Blob çalışıyor demek).
- [ ] `https://avukat-portfoy.vercel.app/robots.txt` → `Disallow: /` (Google'a kapalı).
- [ ] Bir sayfanın bağlantısını WhatsApp'ta paylaşın: önizleme görseli çıkmalı.

## 7. Alan adını bağlama günü

1. Vercel → **Settings → Domains → Add**: `alanadi.com` (ve `www.alanadi.com`) ile
   `panel.alanadi.com`. Vercel her biri için gereken DNS kayıtlarını gösterir; bunları alan adını
   aldığınız firmanın panelinde ekleyin. SSL sertifikası kendiliğinden kurulur.
2. Environment Variables:
   - `NEXT_PUBLIC_SITE_URL` = `https://alanadi.com`
   - `ADMIN_HOST` = `panel.alanadi.com`
   - `ALLOW_INDEXING` = `true` (site Google'a açılır)
3. **Redeploy**.
4. Eski `.vercel.app` adreslerini Domains'den yeni alan adına yönlendirin (Redirect) ya da silin.
5. <https://search.google.com/search-console> → siteyi ekleyin → **Site haritaları** →
   `sitemap.xml` gönderin.
6. KVKK aydınlatma metnindeki barındırma bilgisi (`src/content/legal.ts`, şu an
   "yayına alındığında doldurulacak" yazıyor): Vercel (ABD merkezli, sunucu Frankfurt) ve Neon
   (sunucu Frankfurt). Metnin son halini avukat onaylamalı.

> **Plan notu:** Vercel'in Hobby planı kişisel, ticari olmayan kullanım içindir. Test süresince
> sorun yok; site gerçek alan adıyla yayına girdiğinde Pro plana geçmek kurallara uygun olur.

---

## Sonrası

- **Şifre unutulursa:** Canlı veritabanında yeni şifre verilir (PowerShell, proje klasöründe):

  ```powershell
  $env:DATABASE_URL = '<Neon adresi>'; npx payload run scripts/set-password.ts avberkaydinçerşenyol
  ```

- **Veritabanında değişiklik gerektiren bir kod güncellemesinde** (yeni alan eklemek gibi):
  `npx payload migrate:create <kısa-ad>` ile migration oluşturulur ve kodla birlikte push edilir.
  Vercel derlerken canlı veritabanına uygular.
- **Yedek:** Neon, Free planda son birkaç saatin geri yüklemesini tutar. Önemli bir değişiklikten
  önce Neon'da **Branches → Create branch** ile anlık bir kopya alınabilir.
