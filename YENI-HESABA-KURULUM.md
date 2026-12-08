# Siteyi başka bir Vercel hesabında baştan kurmak

Vercel bir projeyi doğrudan başka birinin kişisel hesabına aktarmaz, yalnızca bir takıma aktarır.
Bu yüzden yeni hesapta proje baştan kurulur ve görseller kopyalanır.

Yeni Vercel hesabı **hiçbir GitHub hesabına bağlı değil**. Bu yüzden Vercel, GitHub'daki her
değişikliği kendisi fark edip yayınlayamaz. Bunun yerine yayını **GitHub Actions** yapar:
`main` dalına her push'ta GitHub kodu Vercel'e gönderir, Vercel siteyi eskisi gibi derleyip yayınlar
(`.github/workflows/vercel-deploy.yml`). Bunun için GitHub'a Vercel hesabından alınan bir anahtar girilir.

**Değişmeyenler:**
- **Veritabanı:** Neon olduğu gibi kalır, yeni proje aynı veritabanına bağlanır. İçerik, sorular ve
  panel hesabı aynen kalır.
- **Kod:** GitHub deposu aynı.

**Yeniden kurulanlar:**
- Vercel projesi
- Görsel deposu (Blob)
- Ortam değişkenleri
- Yayın bağlantısı (GitHub Actions)

Eski hesaptaki proje, her şey yeni hesapta çalışana kadar **silinmez**.

---

## 1. Eski projeden değerleri not edin

Eski hesap → proje → **Settings → Environment Variables**. Şu değerleri göz simgesiyle açıp güvenli
bir yere (şifre yöneticisi gibi) kopyalayın. **Bu değerler gizlidir**, sohbete ya da bir dosyaya
yazmayın.

| Ad | Not |
|---|---|
| `DATABASE_URL` | Neon adresi. Yeni projede aynısı kullanılır. |
| `PAYLOAD_SECRET` | Aynısı olabilir ya da yenisi üretilebilir (aşağıda). |
| `PANEL_PASSWORD_HELP` | Varsa. |

Vercel bu değerleri "gizli" (Sensitive) olarak sakladıysa göz simgesi görünmez ve değer bir daha
okunamaz. O zaman:

- **`DATABASE_URL`:** Neon → proje → **Connect** → **Connection pooling** açık → şifreyi gösterin →
  `postgresql://…` ile başlayan adresi kopyalayın.
- **`PAYLOAD_SECRET`:** yeni bir değer üretin (PowerShell):

  ```powershell
  node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
  ```

  Bu anahtar yalnızca panel oturumlarını imzalar. Değişirse panelde açık oturumlar kapanır, bir kez
  yeniden giriş yapılır. Kullanıcı adı ve şifre aynen çalışır.

`BLOB_READ_WRITE_TOKEN`, `NEXT_PUBLIC_SITE_URL` ve `ADMIN_HOST` yeni projede yeniden oluşturulur.
`ALLOW_INDEXING` eklenmez.

## 2. Yeni hesapta projeyi oluşturun

Proje, bilgisayarınızdan Vercel'in komut satırı aracıyla oluşturulur (GitHub bağlantısı gerekmez).
Proje klasöründe, bir PowerShell penceresinde:

```powershell
npx vercel login
```

Yeni hesabın e-posta adresini girin, gelen postadaki onay bağlantısına tıklayın. Sonra:

```powershell
npx vercel link
```

Soruları şöyle cevaplayın:

| Soru | Cevap |
|---|---|
| Set up …? | **Y** |
| Which scope …? | yeni hesabınız |
| Link to existing project? | **N** |
| What's your project's name? | `avukat-portfoy` |
| In which directory is your code located? | `./` (Enter) |
| Want to modify these settings? | **N** |
| Git bağlantısı sorulursa (… connect … repository?) | **N** |

Komut proje klasöründe `.vercel/project.json` dosyasını oluşturur. İçindeki `orgId` ve
`projectId` değerleri 5. adımda gerekecek. Bu dosya GitHub'a gönderilmez.

Ardından yeni hesap → proje → **Settings → Environment Variables** bölümüne 1. adımdaki değerleri
girin (`DATABASE_URL`, `PAYLOAD_SECRET`, varsa `PANEL_PASSWORD_HELP`). Ortam olarak
**Production** seçili olsun.

**İlk yayın (bilgisayardan):** aynı PowerShell penceresinde:

```powershell
npx vercel deploy --prod
```

Kod Vercel'e yüklenir ve orada derlenir; `.env` gibi gizli dosyalar `.vercelignore` sayesinde
gönderilmez. Bitince komut sitenin adresini yazar. Sonraki yayınlar 5. adımda kurulan GitHub
Actions ile kendiliğinden olur; arada elle yayın gerekirse bu komut yine kullanılabilir.

> Vercel'in **Add New → Project → Import** ekranını kullanmayın: hesap GitHub'a bağlı olmadığı için
> orada "Could not access the repository" hatası alırsınız.

## 3. Yeni görsel deposunu açın

Yeni hesap → proje → **Storage** → **Create** → **Blob** → ad: `avukat-medya` → projeye bağlayın.
`BLOB_READ_WRITE_TOKEN` değişkeni projeye kendiliğinden eklenir.

## 4. Görselleri kopyalayın

Bilgisayarınızda, proje klasöründe:

```powershell
npm run blob-kopyala
```

Betik iki anahtar sorar (ekrana yazılmaz):

1. **Eski hesabın anahtarı:** eski hesap → **Storage** → `avukat-medya` → **.env.local** sekmesi →
   `BLOB_READ_WRITE_TOKEN`
2. **Yeni hesabın anahtarı:** aynı yer, yeni hesapta

Betik bütün dosyaları aynı adlarla yeni depoya kopyalar. Eski depodan hiçbir şey silinmez.
Yarıda kalırsa yeniden çalıştırabilirsiniz, kopyalanmış dosyalar atlanır.

## 5. Yayını GitHub'a bağlayın (GitHub Actions)

**Vercel anahtarı:** yeni Vercel hesabı → sağ üstte profil → **Account Settings** → **Tokens** →
**Create**. Ad: `github-yayin`, kapsam: hesabınız, süre: **No Expiration** (süreli seçerseniz süre
dolunca yayın durur). Oluşan anahtarı kopyalayın; bir daha gösterilmez. **Gizlidir**, yalnızca
aşağıdaki GitHub ekranına yapıştırın.

**GitHub'a girin:** GitHub → `avukat-portfoy` deposu → **Settings** → **Secrets and variables** →
**Actions** → **New repository secret**. Üç tane ekleyin:

| Name | Değer |
|---|---|
| `VERCEL_TOKEN` | az önce oluşturduğunuz anahtar |
| `VERCEL_ORG_ID` | `.vercel/project.json` dosyasındaki `orgId` |
| `VERCEL_PROJECT_ID` | aynı dosyadaki `projectId` |

**İlk yayın:** GitHub → depo → **Actions** → soldan **Vercel'e yayınla** → **Run workflow** →
**Run workflow**. Birkaç dakika sürer; yeşil tik çıkınca site yeni hesapta yayındadır.
Bundan sonra `main`'e her push siteyi kendiliğinden yayınlar. Yayının ayrıntısı hem GitHub
**Actions** sekmesinde hem Vercel **Deployments** sayfasında görünür.

İlk yayında site açılır, ama görseller görünmez ve panel kapalıdır (görseller 4. adımda kopyalandıysa
görünür). Panel 6. adımda açılır.

**Eski projenin yayınını durdurun:** eski hesap → proje → **Settings → Git** → **Disconnect**.
Yoksa her push iki projede birden derlenir ve ikisi aynı veritabanında aynı anda güncelleme
yapmaya çalışabilir. Eski site son hâliyle açık kalmaya devam eder.

## 6. İki adresi ayarlayın

1. Yeni proje → **Settings → Domains**. Vercel'in verdiği adres orada yazar
   (ör. `avukat-portfoy-xyz.vercel.app`). Bu **ana site**.
2. **Add Domain** → sonu `.vercel.app` olan ikinci bir ad ekleyin (ör. `avukat-panel-xyz.vercel.app`).
   Bu **panel**.
3. **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` = `https://` + ana site adresi
   - `ADMIN_HOST` = panel adresi (`https://` olmadan)
4. **Deployments** → en üstteki → **⋯ → Redeploy** (ya da GitHub **Actions** → **Run workflow**).

Eski adresler (`berkay-dincer-senyol.vercel.app` ve panel adresi) eski projede kalır. Gerçek alan adı
yakında bağlanacağı için yeni geçici adresler kullanmak yeterli.

## 7. Güvenlik ayarı

Yeni proje → **Firewall** → **Bot Management** → **AI Bots** → **Block** → kaydedin.

## 8. Test

- [ ] Ana site açılıyor; portre ve diğer görseller görünüyor.
- [ ] Ana sitede `/admin` adresi **404** veriyor.
- [ ] Panel adresi giriş ekranını açıyor; mevcut kullanıcı adı ve şifreyle giriş yapılıyor.
- [ ] Panelde bir metni değiştirip kaydedin, birkaç saniye içinde sitede görünmeli.
- [ ] Panelden yeni bir görsel yükleyin, sitede açılmalı.
- [ ] Koda küçük bir değişiklik push edin: GitHub **Actions** sekmesinde yayın başlamalı, bitince Vercel **Deployments** sayfasında görünmeli.
- [ ] `/robots.txt` → `Disallow: /` (Google'a hâlâ kapalı).

## 9. Eski hesabı kapatma

Yeni hesapta her şey en az bir hafta sorunsuz çalıştıktan sonra eski hesapta proje ve `avukat-medya`
deposu silinebilir. **Depoyu silmek geri alınamaz**: yeni sitede bütün görsellerin açıldığından emin
olmadan silmeyin.

## 10. Alan adı

Alan adı (`berkaydincersenyol.av.tr`) ve e-posta kayıtları **yeni hesabın** **Domains** sayfasına
eklenir (YAYINA-ALMA.md, 7. bölüm). Alan adı eklendikten sonra 6. adımdaki iki ortam değişkeni
yeni adreslerle güncellenir ve GitHub **Actions** → **Run workflow** ile yeniden yayınlanır.

## 11. Veritabanını başka bir Neon hesabına taşıma

Veritabanı birebir kopyalanır; eski veritabanında hiçbir şey değişmez.

1. **Yeni Neon hesabında boş proje açın:** ad `avukat-portfoy`, bölge **AWS Europe Central 1
   (Frankfurt)**, PostgreSQL sürümü eski projeyle aynı (eski proje → **Settings** → **General**'da yazar).
2. **Docker Desktop'ı açın** ve "Engine running" yazmasını bekleyin.
3. **Panelde değişiklik yapmayı bırakın.** 5. maddedeki yayın bitene kadar yapılan değişiklikler eski
   veritabanına yazılır ve yeniye geçmez.
4. Proje klasöründe:

   ```powershell
   npm run neon-tasi
   ```

   Önce **eski**, sonra **yeni** hesabın bağlantı adresini sorar (Neon → proje → **Connect** → kopyala).
   Yeni veritabanı boş değilse durur. Sonunda her tablodaki kayıt sayılarını karşılaştırır.
5. Vercel → proje → **Settings → Environment Variables** → `DATABASE_URL` → **Edit** → yeni hesabın
   adresi (**Connection pooling** açık) → **Save**. Sonra GitHub **Actions** → **Vercel'e yayınla** →
   **Run workflow**.
6. Sitede içerik ve panel girişi çalışıyorsa taşıma bitmiştir. Eski Neon projesini bir hafta sonra silin.
