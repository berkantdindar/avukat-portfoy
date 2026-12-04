/**
 * Articles written by the lawyer, synced to the "posts" collection by scripts/add-articles.ts.
 * Text is kept as written in the source documents.
 */
import { b, bem, doc, em, h, link, ol, p, pr, text, ul, ulRich } from './lexical'

/** "Örnek:" paragraph with the label in bold, as in the source documents. */
const example = (value: string, label = 'Örnek:') => pr(b(`${label} `), text(value))

export type Article = {
  slug: string
  title: string
  type: 'article' | 'blog'
  /** Turkish category name; the category is created when missing */
  category: string
  /** English category name, set when the category is created */
  categoryEn?: string
  excerpt: string
  /** short title for Google results (about 35 characters; the lawyer's name is appended) */
  seoTitle: string
  seoDescription: string
  publishedAt: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content: any
}

export const ARTICLES: Article[] = [
  {
    // Source: "HEMAD (Av. Berkay Dinçer ŞENYOL Makale-1).docx"
    slug: 'pandemi-sonrasi-kira-hukukunun-donusumu',
    title: 'Olağanüstü Dönemin Hukuki Mirası: Pandemi Sonrası Kira Hukukunun Dönüşümü ve Ekonomik Etkileri',
    seoTitle: 'Pandemi Sonrası Kira Hukuku',
    type: 'article',
    category: 'Kira Hukuku',
    excerpt:
      'COVID-19 pandemisinin kira ilişkilerine etkisi, %25 kira artış sınırı dönemi, sulh hukuk mahkemelerine yansıyan kriz, zorunlu arabuluculuk ve sürdürülebilir bir kira politikası için öneriler.',
    seoDescription:
      'Pandemi sonrası kira hukukundaki düzenlemeler, %25 artış sınırı, zorunlu arabuluculuk ve kira krizinin ekonomik etkileri üzerine bir değerlendirme.',
    publishedAt: '2026-12-04T09:00:00.000Z',
    content: doc(
      pr(
        em(
          'Av. Berkay Dinçer ŞENYOL — Hukuk ve Ekonomi Araştırmaları Derneği Kurucu Yönetim Kurulu Üyesi ve Yönetim Kurulu Başkan Yardımcısı',
        ),
      ),

      h('h2', 'Giriş'),
      p(
        `Bilindiği üzere; 11 Mart 2020 tarihinde resmi makamlarca duyurulan ilk vaka ile birlikte ülkemiz, COVID-19 pandemi süreci içerisine girmiştir. Sağlık Bakanlığı, 1 Nisan 2020 tarihi itibarıyla virüsün, Türkiye’nin 81 ilinin tamamına yayıldığını açıklamıştır. Pandemi süreci, hayatımızın birçok yönünü pratikte etkilediği gibi belli başlı konuların hukuki ve ekonomik yönlerini & süreçlerini direkt olarak etkilemiş ve değiştirmiştir. Bu hususların başında; kira hukuku mevzuu ve kira hukukuna dair getirilen yeni düzenlemeler, değişiklikler ve bu değişiklikler öncesi ve sonrasında şekillenen ekonomik etkiler gelmektedir.`,
      ),

      h('h2', 'Pandemi Öncesi Tablo'),
      p(
        `Pandemi öncesi dönemde Türk kira hukuku, esas itibarıyla 6098 sayılı Türk Borçlar Kanunu'nun (TBK) 299–378. maddeleri arasında düzenlenmekteydi. TBK m. 344 kira bedelinin belirlenmesine ilişkin esas kanun maddesi olarak bu husustaki çerçeveyi ve standartları belirliyordu. Çoğu sözleşmede, kira bedelleri ve artış oranları kanun tarafından çerçevesi çizilen ve belirlenen “TÜFE 12 aylık ortalama” ile sınırlandırılmıştı. Ancak uygulamada (taraflar arası ilişkide) bu sınırın yeterince uygulanmadığı, piyasada fiili olarak kira bedellerinin yasal artış sınırını çoktan aştığı, yasaya aykırı olarak artışların yapıldığı ve taraflar arası gerginliğin artmaya başladığı görülmeye başlanmakta ve kira hukuku uyuşmazlıklarına dair yapılan yasal yol başvuruların sayısı da git gide artmaktaydı.`,
      ),

      h('h2', 'COVID-19’un Kira İlişkilerine İlk Darbesi'),
      p(
        `COVID-19 pandemisinin tüm ülkeyi sarmasıyla birlikte, işbu durumun kira sözleşmeleri açısından mücbir sebep teşkil edip etmediği yargı camiası içerisinde tartışma konusu olmuş; kimi doktrinler tarafından Yargıtay'ın daha eski tarihli kararlarında "salgın hastalık" türündeki olayların sözleşme ilişkisi açısından mücbir sebep sayıldığı hatırlatılmıştır. Bu hususta yine, faaliyetleri belirsiz süre ile durdurulan işletmelere ilişkin kira sözleşmelerinde mücbir sebep çerçevesinde değerlendirme yapılması gerektiği ileri sürülmüş; kiracının kira ödeme yükümlülüğünün tamamen ortadan kalkmayıp, sözleşmenin uyarlanması yoluna başvurulabileceği vurgulanmıştır. Her ne kadar meslek profesyonelleri tarafından “hukuksal” boyutta bu tarzda değerlendirmeler yapılsa da fiili durumda geçim krizi, sürecin yarattığı belirsizlik hali ve çıkar çatışmalarının yarattığı kriz anları nedeniyle uygulamada kiracı-kiraya veren ilişkilerindeki gerginlik hızla yükselmiştir.`,
      ),

      h('h2', 'Alınan Tedbirler ve Getirilen Düzenlemeler'),
      p(
        `Pandemi döneminde Türkiye'de doğrudan bir kira moratoryumu (borç ödeme yükümlülüklerinin geçici olarak askıya alınması veya ertelenmesi) uygulanmamış; ancak icra ve tahliye işlemlerine getirilen geçici kısıtlamalar kiracıları dolaylı olarak belirli bir süre için korumuştur. Bu dönemde özellikle iş yeri kiralarında tarafların mahkeme aracılığıyla TBK m.138 uyarınca “Aşırı İfa Güçlüğü” hukuki sebebine dayanarak genellikle sözleşme uyarlaması talep etmesi durumu öne çıkmıştır. Dolayısıyla bu taleplerden ötürü de mahkemelerin iş yükü ciddi oranda artmıştır.`,
      ),
      p(
        `İlerleyen süreçte pandeminin yaşamsal/biyolojik etkileri azalmaya başlasa da hukuki & ekonomik etkileri vatandaşlar açısından daha da hissedilir hale gelmeye başlamıştır. Bu durumların ve tepkilerin farkında olan yasa koyucu, 11 Haziran 2022 tarihinde Resmî Gazete'de yayımlanarak yürürlüğe giren 7409 sayılı Kanunun 4. maddesi ile Türk Borçlar Kanunu'na eklenen Geçici Madde 1 uyarınca, yalnızca konut kiralarında geçerli olmak üzere, 11 Haziran 2022 ile 1 Temmuz 2023 tarihleri arasında yenilenecek kira sözleşmelerinde uygulanacak en yüksek kira artış oranını %25 olarak belirlenmiştir. Söz konusu düzenleme; kira bedelinin yabancı para cinsinden kararlaştırıldığı konut kirası sözleşmelerinde, beş yıldan uzun süreli ya da beş yıl geçtikten sonra yenilenen konut kiralarında ve çatılı iş yeri kiralarında uygulanmamıştır. İşbu geçici maddede belirlenen oranı geçecek şekilde yapılan sözleşmeler, fazla miktar yönünden geçersiz kabul edilmiştir. Bu düzenleme, daha sonra 15 Temmuz 2023 tarihinde Resmî Gazete'de yayımlanarak yürürlüğe giren 7456 sayılı Kanunun 23. maddesi ile Türk Borçlar Kanunu'na eklenen Geçici Madde 2 uyarınca aynı şartlarla 1 Temmuz 2024'e kadar uzatılmıştır.`,
      ),

      h('h2', '%25 Kira Artış Sınırı Döneminin Arka Planı: Fiyat Artışları'),
      p(
        `Yukarıda bahsedilen kira artış oranı sınırlamalarına ilişkin getirilen düzenlemeler ile yasa koyucu kiracıları bir süre rahatlatacağını düşünürken işbu düzenlemelerin uygulamaya çok farklı yansımaları oldu. Tahmin edilebileceği üzere; 2022 yılında yapılan araştırmalara göre İstanbul'da konut kiraları son bir yılda %144, son iki yılda ise %319 artış göstermiş; Ankara'da son bir yılda %163, İzmir'de ise %154 artış gerçekleşmiştir. Dolayısıyla yasa koyucu tarafından getirilen kira artış oranı sınırlaması hali hazırda devam eden kira sözleşmelerinin kiracılarını korurken; yeni yapılacak kira sözleşmeleri bakımından kiracı tarafı koruma mekanizmasından yoksun kaldı. Kiraya veren taraflar, mevcut şart ve durumlardan ötürü kira bedellerini fahiş oranda belirlemeye başladı. Dolayısıyla bu dönem ile birlikte kira ilişkileri bakımından arz/talep dengesi git gide bozulmaya başladı. Pandeminin son demlerine giriliyor olsa da kira ilişkileri bakımından adeta bir “kira krizi” durumu ortaya çıktı.`,
      ),

      h('h2', 'Yargıya Yansıyan Kriz'),
      p(
        `Gayrimenkul Hukuku Derneği verilerine göre kira tahliye davaları sayısı 2022 yılının tamamında 22.000 civarında iken, 2023 yılının yalnızca ilk 6 ayında 47.000 civarına ulaşmış; aynı dönemde kira tespit davaları 100.000 civarına çıkmış ve sulh hukuk mahkemeleri artık çalışamaz hale gelmiştir. Görülebileceği üzere yasa koyucu tarafından alınan önlemler, anlık semptomlara yönelik ve kapsayıcı olmayan çözümler olarak kalmıştır. Kira hukukundaki tüm bu sorunlar, Sulh Hukuk Mahkemelerinin önüne yığılan kümülatif bir krize dönüşmüştür.`,
      ),
      p(
        `Mahkemelerin ve yargı çalışanlarının geri bildirimleri sonucunda yasa koyucu tarafından, 5 Nisan 2023 tarihli ve 7445 sayılı Kanun'un 37. maddesiyle kira ilişkisinden kaynaklanan uyuşmazlıklarda dava açmadan önce arabulucuya başvurulması zorunlu dava şartı haline getirilmiştir. Bu düzenlemenin hem yargı yükünü azaltmayı hem de taraflar arasında daha hızlı çözüm sağlamayı hedeflediği belirtilmiştir. Kira uyuşmazlıklarına ilişkin olarak arabuluculuk kurumunun dava şartı (bir nevi zorunluluk) haline getirilmesi hukuk camiasında kimilerince olumlu karşılanmış kimilerince olumsuz karşılanmıştır. Olumlu görüşe göre; mahkemelerin iş yükü azaltılmış ve uzun dava sürecine girilmeden daha hızlı sonuçlar alınabilmeye başlanmıştır. Olumsuz görüşe göre; hali hazırda kriz anında olan tarafların dava öncesi bir de arabuluculuk sürecine girmeye mecbur tutulması pratikte hiçbir fayda sağlamayıp, zaman ve emek kaybına yol açmaktadır. Şu bir gerçek ki: Kira uyuşmazlıklarında dava şartı arabuluculuk uygulaması o anda iş yükü bakımından kriz halinde olan mahkemelere bir nevi nefes aldırmış ve uyuşmazlıklar bakımından bir süzgeç görevi görmüştür. Oranlar tartışmalı olsa da alternatif bir uyuşmazlık çözüm yolu olduğu gerçeği ortada olan bu kurumun tüm süjelere belli faydalar sağladığı ortadadır.`,
      ),
      p(
        `Kira bedel tespitine ilişkin yargısal krizin bir başka boyutu da davaların; mahkemenin iş yükü, bilirkişi raporları ve itiraz süreçleri gibi değişkenlere bağlı olarak ilk derece mahkemesi safhasında 1–2 yıl, itiraz (istinaf) safhasında da minimum 2-3 yıl sürmesi ve dolayısıyla uzun süren davaların yargıya olan güveni azalttığı gerçeğidir. Kira uyuşmazlıkları bakımından elde edilmesi beklenen pratik fayda bakımından da uzun süren yargılamalar, bu krizi derinleştirmiştir.`,
      ),

      h('h2', 'Ekonomik Etkiler'),
      p(
        `Yukarıda anlatılan önlemler “geçici” bir süre için getirilen önlemler olup; 2 Temmuz 2024 tarihinden itibaren yenilenen kira sözleşmeleri bakımından pandemi öncesi dönemdeki genel uygulamaya geri dönülmüştür. Bu noktadan itibaren pandemi sonrası ülke ekonomisin vatandaşlar için genel itibariyle zorlayıcı bir hal aldığı gerçektir. Enflasyonun zirve yaptığı dönemlerde yasal kira artış oranlarının %60–65'e çıkması, kiracılar üzerinde ağır bir ekonomik baskı oluşturmuştur.`,
      ),
      p(
        `TCMB verilerine göre kira artışlarındaki ivme 2021 yılının son çeyreğinden itibaren hızlanmış ve 2022 yılının ikinci yarısında zirve seviyelere ulaşmıştır. Ocak 2026 itibarıyla Yeni Kiracı Kira Endeksi yıllık artış oranı %34,2'ye gerilemiş; ancak TÜİK Gerçek Kira Endeksi hâlâ %56,6 seviyesinde kalmıştır.`,
      ),
      p(
        `Pandemi sürecinde kira fiyatlarının coğrafi olarak incelemesine bakıldığında; en çok artış olan il %25 ile Muğla olmuş, onu %23 ile İstanbul ve %21 ile Antalya izlemiştir. Turistlerin yoğun olduğu bölgelerde kira bedelleri artarken, kırsal bölgelerde düşüş gözlemlenmiştir. Bu dönemde üniversitelerin uzaktan eğitime geçmesiyle üniversite kentlerinde kiralık konut talebinin azaldığı da tespit edilmiştir. Bu da kira bedellerine ilişkin belirlemelerde dengesizlik/dalgalanma yaratmıştır.`,
      ),
      p(
        `AB İstatistik Ofisi verilerine göre Türkiye, kiracı nüfus oranı bakımından Avrupa ülkeleri arasında en fazla kiracıya sahip dördüncü ülke konumundadır. Dolayısıyla kira hukukuna ilişkin düzenlemeler hukuksal ve ekonomik zeminleri doğrudan etkilemektedir. Buna bağlı olarak yukarıda bahsedilen kriz durumları, yargı organlarının iş yükü artışları ve ekonomik etkiler vs. durumlar direkt etki olarak kendini göstermektedir. Bu durumlar da kira hukukuna ilişkin düzenlemelerin ve alınması gereken önlemlerin çok boyutlu düşünülmesini gerekli kılmaktadır. Tüm pandemi süreci ve sonrası bize bunu net olarak göstermiştir.`,
      ),
      p(
        `2023 yılı sonundan itibaren yeni kiracı kira endeksindeki yavaşlama eğiliminin, 2024 yılı ikinci çeyreğinden itibaren TÜİK Gerçek Kira Endeksi'ne yansımaya başladığı görülmektedir. Bu eğilim, ilerleyen dönemlerde piyasa normalleşmesinin işareti olarak değerlendirilmektedir.`,
      ),

      h('h2', 'Değerlendirme ve Sonuç'),
      p(
        `%25 kira artış sınırı uygulaması, olağanüstü enflasyon döneminde kiracılara yönelik ivedi bir koruma refleksi olarak işlev görmüştür. Ancak bu müdahale; mülk sahiplerinin yasal artış sınırını aşmak için tahliye baskısı uygulamasına, bu hususta hukuksuz ve etik dışı uygulamalara başvurmasına, kayıt dışı kira artışlarına ve yargı sisteminin yoğunluk sebebiyle sıkışmasına zemin hazırlamıştır. Yukarıda da ifade ettiğimiz üzere, kriz anında anlık olarak ortaya çıkan semptomlara geçici bir çözüm bulma yoluna gidilmeye çalışılmış ancak yapısal sorunlar çözülmemiştir.`,
      ),
      p(
        `Sonuç olarak; hukuk ve ekonomi zemininde “Sürdürülebilir Bir Kira Politikası İçin Öneriler” düşünüldüğünde akla şu çözüm önerileri gelebilir:`,
      ),
      ul([
        'Karmaşık ve kimi konularda pratik fayda sağlamaktan uzak halde bulunan kira mevzuatının reforme edilerek daha sade, dengeli, çözüm odaklı ve işlevsel bir hale getirilmesi.',
        'Uygulamadaki dosya ağırlığı ve pratik önemi gözetildiğinde, Kira Tespit ve Tahliye davalarında ihtisas mahkemelerinin kurulması.',
        'Dava sürelerinin kısaltılması. Bu hususta yargısal uygulamaların reforme edilmesi.',
        'Sosyal konut stoğunun artırılarak piyasa baskısının azaltılması.',
        'Kira yardımı mekanizmalarının sosyal devlet mantığı içerisinde yasal düzlemde oluşturulması.',
        'Dövize endeksli kira sözleşmelerinin daha kapsamlı ve detaylı biçimde düzenlenmesi.',
      ]),

      h('h2', 'Kaynakça'),
      ulRich([
        [
          text('Kakıcı Şimşek, E., "Pandemi Sürecinde Kira Hukuku", '),
          em('Hürriyet Aile'),
          text(', 18 Eylül 2020, '),
          link('https://www.hurriyet.com.tr/aile/pandemi-surecinde-kira-hukuku-41615030'),
        ],
        [
          text('Kutel Hukuk Bürosu, "Pandeminin Kira Sözleşmelerine Etkisi", '),
          link('https://kutelhukuk.com/blog/pandeminin-kira-sozlesmelerine-etkisi'),
        ],
        [
          text(`Hürriyet, "İstanbul, Ankara, Antalya, İzmir ve Bursa'da Ev Kiraları Ne Kadar?", 16 Kasım 2022, `),
          link(
            'https://www.hurriyet.com.tr/bilgi/galeri-istanbul-ve-ankara-antalya-izmir-ve-bursada-ev-kiralari-ne-kadar-42171647',
          ),
        ],
        [
          text('Gayrimenkul Hukuku Derneği (GHD), Kiraz, A. G., Kira Tahliye ve Tespit Davası İstatistikleri Açıklaması, '),
          em('Dünya Gazetesi'),
          text(', 11 Ağustos 2023, '),
          link('https://www.dunya.com/sektorler/emlak/kira-tahliye-davalari-patladi-haberi-701252'),
        ],
        [
          text('TCMB Blog, "Kiralar İçin Yeni Bir Gösterge: Yeni Kiracı Kira Endeksi", 17 Şubat 2026, '),
          link(
            'https://tcmbblog.org/wps/wcm/connect/blog/tr/main+menu/analizler/kiralar+icin+yeni+bir+gosterge+yeni+kiraci+kira+endeksi',
          ),
        ],
        [
          text('GABORAS / GOS Terminalleri, "Pandemi Döneminde 20 İlin Yeni Konutlardaki Kira Fiyatları Araştırması", 2020, '),
          link('https://www.ekonomist.com.tr/emlak/kiralara-pandemi-ayari-iste-en-cok-artisin-yasandigi-il-14625'),
        ],
        [
          text('Denktaş Hukuk, "Kira Artışı — 2025 Yasal Düzenlemeleri", '),
          link('https://denktas.av.tr/kira-hukuku/kira-artisi'),
        ],
      ]),
    ),
  },
  {
    // Source: "(Arşiv-2) Kişisel Verilerin Korunması Kanunu ve Uygulamaları.pdf"
    slug: 'kisisel-verilerin-korunmasi-kanunu-ve-uygulamalari',
    title: 'Kişisel Verilerin Korunması Kanunu ve Uygulamaları',
    seoTitle: 'KVKK: Temel Kavramlar ve İlkeler',
    type: 'blog',
    category: 'Kişisel Verilerin Korunması',
    categoryEn: 'Personal Data Protection',
    excerpt:
      '6698 sayılı KVKK’nın amacı, kişisel veri, hassas veri, veri sorumlusu ve veri işleyen gibi temel kavramlar ile kişisel verilerin işlenmesinde uyulması gereken genel ilkeler, örneklerle.',
    seoDescription:
      '6698 sayılı Kişisel Verilerin Korunması Kanunu: temel kavramlar, hassas veriler, veri sorumlusu ve veri işleyen ayrımı, genel ilkeler ve açık rıza.',
    publishedAt: '2026-12-04T08:00:00.000Z',
    content: doc(
      h('h2', 'Mehazlar'),
      ul([
        ['6698 sayılı Kişisel Verilerin Korunması Kanunu', ' (7 Nisan 2016 yürürlük tarihi)'],
        ['Veri Sorumluları Sicili Hakkında Yönetmelik', ' (1 Ocak 2018 yürürlük tarihi)'],
        [
          'Kişisel Verilerin Silinmesi, Yok Edilmesi veya Anonim Hale Getirilmesi Hakkında Yönetmelik',
          ' (1 Ocak 2018 yürürlük tarihi)',
        ],
        ['30356 sayılı Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ', ' (10 Mart 2018 yürürlük tarihi)'],
        [
          '30356 sayılı Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ',
          ' (10 Mart 2018 yürürlük tarihi)',
        ],
      ]),

      h('h2', 'Amaç'),
      p(
        'Kişilerin siyasi görüşleri, ideolojileri, dini tutumları, cinsel eğilimleri, etnik kökenleri gibi kıstaslara göre (o kişilerin haberi ve rızası olmadan) sınıflandırılması, fişlenmesi, bu bilgilerin elden ele dolaşması satılması gibi hususlar insan onuruna aykırı olup bireylerin mahremiyetlerine (ve hatta özgürlüklerine) de büyük bir müdahaledir. Aynı zamanda bu verilerin istenmeyen kişilerin eline geçme riski de tehlikeyi daha da artırmaktadır. Bu sebeple bireylere ait her türlü kişisel verinin (belirli istisnalar dışında) açık rıza olmadan kaydetme, paylaşma vb yollarla işlenmesinin yasaklanması genel bir ilke olarak kabul edilmiştir. İşte bu sebeplerle birçok ülkede olduğu gibi Türkiye’de de kişisel verilere ilişkin Avrupa Birliği ülkelerindeki standartlara benzer ölçülerde birçok hukuki koruma getirilmiştir.',
      ),
      p(
        'Bilindiği üzere kişisel verilerin korunması hukukunun amacı yalnızca sağlık, etnik köken gibi hassas verileri değil, kişinin günlük su tüketiminden en sevdiği renge kadar her türlü kişisel veriyi korumak. Bu bakış açısı çeşitli kesimlerce fazla korumacı ve abartılı bulunsa da esasında bu yaklaşımın arkasında bireyi teknolojinin getirdiği güce karşı korumak var. Özellikle bilginin gittikçe daha büyük bir güç olması ve Big Data (Büyük Veri), IoT (Internet of Things: Nesnelerin İnterneti) gibi konseptlerin gelecekte varacağı noktayı anlamak, bizi bu “abartılı” korumanın amacını idrak edebilmeye bir nebze daha yaklaştıracaktır.',
      ),
      pr(
        text('Kanunun 1. Maddesinde de Amaç: '),
        bem(
          '“Bu Kanunun amacı, kişisel verilerin işlenmesinde başta özel hayatın gizliliği olmak üzere kişilerin temel hak ve özgürlüklerini korumak ve kişisel verileri işleyen gerçek ve tüzel kişilerin yükümlülükleri ile uyacakları usul ve esasları düzenlemektir.”',
        ),
        text(' şeklinde açıklanmıştır.'),
      ),
      p('Dolayısıyla 6698 sayılı KVKK’nın oluşturulma amaçları içinde:'),
      ol([
        '“Kişisel verinin” kapsamını belirlemek,',
        'Kişisel veri sahibi yani ilgili kişinin kapsamını belirlemek,',
        'Kişisel verinin korunması ile birlikte gerçek kişiyi de korumak, (Aslında kişisel verilerin korunması demek temelde verilerin değil, bu verilerin ilişkili olduğu kişilerin korunmasını amaçlamaktır.)',
        'Kişisel veri işleyen -resmi kurumlar dahil- tüm özel hukuk gerçek ve tüzel kişilerine; hangi kişisel verileri, hangi amaçla, hangi kapsamda, hangi usulde, hangi kanuni dayanakla ve ne kadar süreyle işleyeceklerinin usul ve esaslarını belirlemek,',
        'Bu usul ve esaslara uymamanın yaptırımlarını belirlemek,',
        'VERBİS (Veri Sorumluları Sicil Bilgi Sistemi) kayıt zorunluluğu ile buna ilişkin usul ve şartları belirlemek,',
      ]),
      p('gibi maddeler yer almaktadır.'),

      h('h2', 'Temel Kavramlar'),
      h('h3', '1. Kişisel Veri'),
      pr(
        text('Kişisel veri, Kanunun m.3/1-d ’de şöyle tanımlanmıştır: '),
        bem('“Kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgi”'),
        text('.'),
      ),
      p(
        '“Her türlü bilgi” ifadesi son derece geniş olup; yalnızca bir gerçek kişinin adı soyadı, doğum tarihi, doğum yeri gibi onun kesin teşhisini sağlayan/kimliğini ortaya koyan bilgiler değil; aynı zamanda kişinin telefon numarası, motorlu taşıt plakası, sosyal güvenlik numarası, pasaport numarası, özgeçmiş, resim, görüntü ve ses kayıtları, parmak izleri, e-posta adresi, hobiler, tercihler, etkileşimde bulunulan kişiler, grup üyelikleri, aile bilgileri, sağlık bilgileri, kan grubu bilgisi, sağlık raporu, gerçek kişi hakkındaki görüşler, elektronik cihazların IP adresleri ve MAC adresleri, konum bilgisi, adli sicil kaydı gibi fiziki, ailevi, ekonomik, sosyal ve buna benzer özelliklerine ilişkin bilgiler de kast edilmektedir.',
      ),
      p(
        'Dolayısıyla, yukarıda bahsedilen örneklerdeki gibi kişiyi doğrudan veya dolaylı olarak belirlenebilir kılan tüm veriler kişisel veri olarak kabul edilmektedir.',
      ),
      p(
        'Bu hususta önemli olan verinin kişi ile ilişkilendiriliyor olması ya da onu tanımlayabilmesidir. Örneğin, takma isimler tek başına veya başka kaynaklarla birleştirildiğinde kişiyi tanımlamayı sağlayabilecek nitelikte ise bu tarz veriler de kişisel veri olarak kabul edilir. Ayrıca, sıkça kullanılan kimliği belirli veya belirlenebilir gerçek kişiyle ilişkili müşteri şikayet raporları, çalışan performans değerlendirme raporları, mülakat değerlendirme raporları gibi raporlar, ses veya görüntü kayıtları, resimler, kullanıcı işlem kayıtları gibi kayıtlar, özgeçmiş, bordro, fatura, banka dekontları, kredi kartı ekstreleri, nüfus cüzdanı fotokopileri gibi belgeler ve mektup, davet yazıları gibi yazılar/kayıtlar içinde yer alan veriler de kişisel veri olarak addedilebilir.',
      ),
      example('Bir yöneticinin deneme süresindeki çalışanının performansına ilişkin tuttuğu notlar kişisel veridir.'),
      example(
        'Bir velayet davasında çocuğa, ailesine ilişkin bir çizim yaptırılmıştır. Bu çizim çocuğun ailesine karşı duygularını göstereceği için kişisel veri sayılmaktadır. Hatta söz konusu çizimden hareketle anne ve babanın aile içi davranışları da anlaşılıyorsa, çizim aynı zamanda anne ve babanın da kişisel verisi sayılır.',
      ),
      p(
        'Kanun’a göre bir bilginin kişisel veri sayılması için öncelikle bir gerçek kişiye ait olması gerekmektedir. Dolayısıyla tüzel kişilere ilişkin bilgiler kişisel veri niteliği taşımazlar.',
      ),
      example(
        'Şirket adı, şube adresi gibi veriler tek başlarına kişisel veri sayılmazlar. Diğer bir deyişle, örneğin, bir şirketin adresini veri tabanına kaydetmek kişisel veri işleme olarak nitelendirilmez.',
      ),
      p(
        'Bilginin kişisel veri sayılması için, kimliği belirli ya da belirlenebilir bir kişiye ilişkin olması gerekir: Belirli olma, bir gerçek kişinin yer aldığı gruptaki diğer kişilerden ayırt edilebiliyor olması anlamına gelmektedir. Çoğu durumda, ad ve soyadı ile diğer birtakım bilgilerin kullanılması bir kişiyi belirlemek için yeterli olmaktadır. Ancak, ad ve soyadı her zaman bireyleri belirlemek için yeterli olmamakta; belirli bir kişiye ilişkin bilgiden söz edebilmek için birtakım ek verilere ihtiyaç duyulabilmektedir.',
      ),
      example(
        'Ahmet Demir ismi tek başına bir kişisel veri sayılmaz. Zira belirlenebilir bir kişiyi işaret etmeye elverişli değildir. Bu bilgi; iş adresi, telefon numarası gibi bilgilerle birlikte değerlendirildiğinde ise belirli bir kişiyi göstereceğinden kişisel veri niteliğinde olacaktır. Bunun yanı sıra, bir kişinin adının bilinmemesi de onun belirlenemeyeceği anlamına gelmemektedir.',
      ),
      example(
        'Çiğdem Apartmanı’nda oturan ve X marka otomobili olan, orta yaşlı, uzun boylu kadın ibaresi (bu tanıma uyan tek bir kişinin olması durumunda) kişisel veridir.',
      ),
      example(
        'Cinsiyet, yaş ve maaş verilerinin kombinasyonu orta ölçekli bir şirketteki çalışanlardan birini, adı belirtilmese dahi, belirli kılabilecektir.',
      ),
      p(
        'Bilginin ait olduğu gerçek kişinin belirlenebilirliğinin tespitinde, veri sorumlusunun kimliği belirlemek amacıyla başvurabileceği makul tüm yollar göz önüne alınmalıdır. Ayrıca, bu yolların gerektirdiği çaba ve bu çabanın veri sorumlusunun ilgili faaliyeti gerçekleştirme amacı ile orantılı olup olmayacağı da değerlendirilmelidir.',
      ),

      h('h3', '2. Hassas (Özel Nitelikli) Kişisel Veriler'),
      pr(
        text(
          'Hassas (özel nitelikli) kişisel veriler, kişisel verilerin özel bir türüdür. Bu bilgilerin kişiler hakkında ayrımcılığa yol açabilecek şekilde kullanılabilme ihtimalini öngören Kanun koyucu, hassas kişisel verilerin işlenme şartlarını özel olarak düzenlemiştir. Hassas veriler Kanun’un 6. maddesinde ',
        ),
        b('sınırlı sayıda olmak üzere'),
        text(' düzenlenmiştir. Buna göre aşağıdaki veriler hassas veri olarak kabul edilmektedir:'),
      ),
      ol([
        'Irk ve etnik köken',
        'Siyasi düşünce ve felsefi inanç',
        'Din, mezhep ve diğer inançlar',
        'Kılık ve kıyafet',
        'Dernek, vakıf, sendika üyeliği',
        'Sağlık ve cinsel hayat',
        'Ceza mahkumiyeti ve güvenlik tedbirleri',
        'Biyometrik ve genetik veriler',
      ]),
      example(
        'T.C. Kimlik No, maaş, medeni hal, aile içi sırlar, kredi kartı numarası gibi bilgiler çoğunlukla sanılanın aksine hassas veri değildir.',
        'NOT:',
      ),

      h('h3', '3. Kişisel Veri İşlemek'),
      p(
        'Kişisel verilerin işlenmesi; verilerin tamamen veya kısmen otomatik olan ya da herhangi bir veri kayıt sisteminin parçası olmak kaydıyla otomatik olmayan yollarla elde edilmesi, kaydedilmesi, depolanması, muhafaza edilmesi, değiştirilmesi, yeniden düzenlenmesi, açıklanması, aktarılması, devralınması, elde edilebilir hale getirilmesi, sınıflandırılması ya da kullanılmasının engellenmesi gibi kişisel verilerin üzerinde gerçekleştirilen her türlü işlemi kapsar. (Kanun m.3/1-e bu şekilde tanımlamıştır.)',
      ),
      p('Kısacası, veriler üzerinde yapılan her türlü faaliyet veri işlemedir.'),
      example(
        'Kişisel veriyi elde ettikten sonra bu verinin sadece bir diskte, CD’de, sunucuda depolanması, anılan verilerle başkaca hiçbir işlem yapılmasa, hiç kullanılmasa da bir veri işleme faaliyetidir.',
      ),
      h('h4', 'Kişisel Verilerin Otomatik Yollarla İşlenmesi'),
      p(
        'Kanunda, otomatik işlemenin ne olduğu tanımlanmamıştır. Bu kapsamda, tamamen veya kısmen otomatik olan işleme; insan müdahalesi ya da yardımı konusundaki ihtiyacın asgari seviyeye indirilerek verilerin kaydı, bu verilere mantıksal veya aritmetik işlemlerin uygulanması, verilerin değiştirilmesi, silinmesi, geri elde edilmesi veya aktarılması gibi işlemlerin otomatik veya kısmen otomatik yöntemlerle gerçekleştirilmesi olarak tanımlanabilir.',
      ),
      p(
        'Başka bir ifade ile, otomatik olarak veri işlenmesi; bilgisayar, telefon, saat vb. işlemci sahibi cihazlar tarafından yerine getirilen, yazılım veya donanım özellikleri aracılığıyla önceden hazırlanan algoritmalar kapsamında insan müdahalesi olmadan kendiliğinden gerçekleşen işleme faaliyetlerinin tümünü kapsamaktadır.',
      ),
      h('h4', 'Kişisel Verilerin Otomatik Olmayan Yollarla İşlenmesi'),
      p(
        'Bir veri kayıt sistemine bağlı olarak otomatik olmayan yollarla işleme ise manuel olarak hazırlanan ancak erişimi ve anlamlandırmayı kolaylaştıran işleme faaliyetini ifade etmektedir. Yukarıda belirtildiği gibi, kişisel veriler otomatik işlemeye tabi tutulmasalar dahi, bir “veri kayıt sistemi” aracılığıyla işlendiklerinde de Kanun hükümlerine tabi olmaktadır.',
      ),

      h('h3', '4. Veri Sorumlusu - Veri İşleyen'),
      p(
        'Kanun, kişisel verilerin korunması ve hukuka uygun işlenmesi bakımından asıl yükü veri sorumlusuna yüklemektedir. Bu nedenle veri sorumlusunun kim olduğunun tespiti büyük bir önem arz etmektedir.',
      ),
      pr(
        b('Veri Sorumlusu: '),
        text(
          '“Kişisel verilerin işleme amaçlarını ve vasıtalarını belirleyen, veri kayıt sisteminin kurulmasından ve yönetilmesinden sorumlu olan gerçek veya tüzel kişidir.” (Kanun m.3/1-ı) Günlük dil ile ifade edecek olursak veri sorumlusu, veri işleme faaliyetinin genel anlamda “neden” ve “nasıl” yapıldığını belirleyen kişidir.',
        ),
      ),
      example(
        'Şirketteki görevleri kapsamında veri işleyen şirket çalışanları veri sorumlusu değildir. Şirket tüzel kişiliğinin kendisi veri sorumlusu olarak kabul edilir.',
        'NOT:',
      ),
      pr(
        b('Veri İşleyen: '),
        text(
          '“Veri sorumlusunun verdiği yetkiye dayanarak onun adına kişisel verileri işleyen gerçek veya tüzel kişiyi ifade etmektedir.” (Kanun m.3/1-ğ)',
        ),
      ),
      example('Şirketin anlaşmalı olduğu, şirket adına verileri saklayan bulut hizmeti sağlayıcıları veri işleyendir.'),
      h('h4', 'Kimin Veri Sorumlusu Kimin Veri İşleyen Olduğu Nasıl Tespit Edilir?'),
      p(
        'Bir şirketin veri sorumlusu olduğunu tespit etmek için aşağıdaki konularda karar yetkisinin olup olmadığı dikkate alınabilir:',
      ),
      ol([
        'Hangi kişisel verilerin toplanacağı,',
        'Kişisel verilerin hangi amaçlarla işleneceği,',
        'Hangi kişilerin kişisel verisinin toplanacağına,',
        'Kişisel verilerin kimlere, hangi amaçla aktarılacağı,',
        'Kişisel verilerin hangi süre ile saklanacağı',
      ]),
      p('konularındaki kararlar ancak veri sorumlusu tarafından alınabilir.'),
      p('Veri sorumlusu, akdedeceği bir sözleşme ile aşağıdaki konularda karar alma yetkisini veri işleyene bırakabilir:'),
      ol([
        'Kişisel verilerin toplanmasında hangi bilişim sistemlerinin kullanılacağı,',
        'Kişisel verilerin nasıl saklanacağı,',
        'Veri güvenliğinin sağlanmasının detayları,',
        'Kişisel verilerin bir şirketten diğerine aktarılmasında kullanılacak yöntem,',
        'Veri saklama periyoduna uyulmasını sağlamak için kullanılacak yöntem,',
        'Kişisel verilerin silinmesinde kullanılacak yöntem.',
      ]),
      p(
        'Bu listeler sınırlı olmamakla birlikte, veri sorumlusu ile veri işleyenin rollerinin farklılığını ortaya koymaktadır. Bunlara göre, veri işleyen veri sorumlusu adına yürüttüğü faaliyetlerde teknik bilgisini kullanmakta özgürdür.',
      ),
      p(
        'Özet olarak, veri sorumlusu kişisel verilere dair daha genel ve kapsayıcı kararları alırken; veri işleyen daha teknik kısma dair kararları almaktadır.',
      ),

      h('h3', '5. Veri Sahibi'),
      pr(
        b('Veri sahibi: '),
        text('“Kişisel verisi işlenen gerçek kişidir.” (Kanunun m.3/1-ç ’de veri sahibine “ilgili kişi” denmiştir.)'),
      ),
      example(
        'Telefon numarası kaydedilen bir müşteri, Özlük bilgileri işlenen bir personel, Görüntüleri güvenlik kamerasına kaydedilen bir kişi, Doğumuna ilişkin bilgiler kaydedilen yeni doğmuş bir bebek… vb.',
        'Örnekler:',
      ),
      p(
        'Kural olarak, kişilik ölümle sona erdiğinden ölmüş kişiler veri sahibi sıfatını taşımazlar. Ancak belirli hallerde bu kişiler hakkındaki bilgiler de kişisel veri niteliğinde olabilir.',
      ),
      example(
        'Kişinin ölüm sebebi, biyolojik olarak çocuklarında da olması zorunlu olan bir genetik hastalığı ortaya çıkarıyorsa kişisel veri sayılır. Dikkat edilmesi gerekir ki bu durumda veri sahibi, ölmüş kişinin kendisi değil çocuklarıdır.',
      ),
      p(
        'Dolayısıyla kişisel verilerin korunması hukuku gerçekten de oldukça geniş bir alanı düzenlemektedir. Ancak kişisel verilerin korunması hukuku yalnızca “gerçek kişilerin verilerini” koruma altına almaktadır. Dolayısıyla ancak gerçek kişiler “veri sahibi” yani kanunun ifadesiyle “ilgili kişi” olabilir. Bu kapsamda; vakıf, sendika, şirket gibi tüzel kişiler veri sahibi sayılmıyorken işçi, tüketici ve gerçek kişi tacirler ise kişisel verileri koruma hukukunun kapsamında birer veri sahibi olarak nitelendirilirler.',
      ),

      h('h2', 'Kişisel Verilerin İşlenme Kuralları'),
      p(
        '6698 sayılı Kişisel Verilerin Korunması Kanunu, kişisel verilerin elde edilmesi, kullanılması, saklanması gibi veri işleme faaliyetlerini tamamen yasaklamamakla birlikte, bu faaliyetlerin gerçekleştirilmesini belirli kurallara bağlamıştır. Bu kurallar aşağıda detaylı olarak açıklanmaktadır:',
      ),
      h('h3', '1. Genel İlkeler'),
      p('Kanun’un 4. maddesinde kişisel verilerin işlenmesinde uyulması gereken genel ilkeler belirtilmiştir. Bu ilkeler şunlardır:'),
      ol([
        'Hukuka ve dürüstlük kurallarına uygun olma',
        'Doğru ve gerektiğinde güncel olma',
        'Belirli, açık ve meşru amaçlar için işlenme',
        'İşlendikleri amaçla bağlantılı, sınırlı ve ölçülü olma',
        'İlgili mevzuatta öngörülen veya işlendikleri amaç için gerekli olan süre kadar muhafaza edilme',
      ]),
      p(
        'Veri işleme faaliyeti, açık rıza da dâhil olmak üzere, hangi hukuki sebebe dayanırsa dayansın veri sorumlusu genel ilkelere uymakla yükümlüdür. Diğer bir deyişle, veri sahibinin açık rızasının alınmış olması kişisel verilerin Kanun’un genel ilkelere aykırı işlenebileceği anlamına gelmez.',
      ),
      h('h4', 'Belirli, Açık ve Meşru Amaçlar İçin İşlenme'),
      p(
        'Bu ilke, veri sorumlusunun veri işleme amacını açık ve kesin olarak belirlemesini ve bu amacın meşru olmasını zorunlu kılar. Amacın meşru olması, veri sorumlusunun yapmış olduğu iş veya sunmuş olduğu hizmetle bağlantılı ve bunlar için gerekli olması anlamına gelmektedir.',
      ),
      example(
        'Bir hazır giyim mağazasının, müşterilerinin kimlik ve iletişim bilgilerini işlemesi meşru amaç kapsamındayken, kan gruplarını işlemesi meşru amaç kapsamında değerlendirilemeyecektir.',
      ),
      example(
        'Bir marketin müşterilerinin etnik kökenlerine göre ürünleri farklı fiyatlandırmak için etnik köken bilgisini işlemesi halinde de amaç meşru kabul edilemez.',
      ),
      h('h4', 'İşlendikleri Amaçla Bağlantılı, Sınırlı ve Ölçülü Olma'),
      p(
        'Bu ilke, işlenen verilerin belirlenen amaçların gerçekleştirilmesine elverişli olmasını, amacın gerçekleştirilmesiyle ilgili olmayan veya ihtiyaç duyulmayan kişisel verilerin işlenmesinden kaçınılmasını ifade eder.',
      ),
      example(
        'Bir şirketin alacak tahsil birimi, belirli bir borçluya erişmeye çalışmaktadır. Bu amaçla borçlu ile aynı isme sahip birçok kişinin bilgilerini toplar. Araştırma sonrasında söz konusu kişilerin borçlu olmadığı ortaya konulur. Bu aşamadan sonra, alacak tahsil biriminin yapması gereken bu kişilerin bilgilerini sistemden silmektedir. Zira bu verilerin işlenme amacıyla ilgili olmadığı ortaya çıkmıştır. Ancak kişilerin tekrar sebepsiz bir şekilde aynı araştırmaya konu olmamaları için gereken asgari bilgileri sistemde tutması mümkün olacaktır.',
      ),
      h('h4', 'İlgili Mevzuatta Öngörülen veya İşlendikleri Amaç İçin Gerekli Olan Süre Kadar Muhafaza Edilme'),
      p(
        'Bu ilkeye göre, veri sorumluları, ilgili mevzuata verilerin saklanması için öngörülen bir süre varsa bu süreye uyacak; yoksa verileri, ancak işlendikleri amaç için gerekli olan süre kadar muhafaza edebilecektir. Salt gelecekte kullanma ihtimalinin varlığına dayanarak veri saklanamayacaktır.',
      ),
      example('6102 sayılı Türk Ticaret Kanunu uyarınca tacirler, ticari yazışmalarını 10 yıl süre ile saklamak zorundadır.'),
      example(
        'Bir şirket, gerek olmamasına rağmen ileride lazım olabileceği ihtimaline binaen müşterilerinin fotoğraflarını veya T.C. kimlik numarasını almamalıdır.',
      ),
      h('h3', '2. Veri İşleme Şartları'),
      p(
        'Kişisel verilerin hukuka uygun olarak işlenebilmesi için genel ilkelere uyulmasının yanı sıra Kanun’un 5. maddesinde sayılan veri işleme şartlarından en az birinin mevcut olması gerekmektedir. Bu şartlar şöyle sıralanabilir:',
      ),
      h('h4', 'A- Veri Sahibinin Açık Rızası'),
      p('Veri sahibinin açık rızası; belirli bir konuya ilişkin olmalı, bilgilendirmeye dayanmalı ve özgürce verilmiş olmalıdır.'),
      pr(b('Açık Rızanın Belirli Bir Konuya İlişkin Olması')),
      p(
        'Rızanın belirli bir konuya ilişkin olmasının anlamı, rıza beyanının hangi verilerin işlenebileceğini ve hangi amaçlarla işleme yapılabileceğini açıkça göstermesidir. Veri sorumlusu, rızanın hangi veri işleme faaliyetlerini kapsayacağı konusunda sınırı çizmelidir. Veri işlemenin spesifik amacı belirtilmeden, birçok amacı kapsayabilecek genel ifadeler kullanılarak alınan rızalar hukuka uygun değildir.',
      ),
    ),
  },
  {
    // Source: "(Arşiv-3) Ayıplı Mal ve Ayıplı Hizmetten Kaynaklı Tüketici Hukuku Davaları.pdf"
    slug: 'ayipli-mal-ve-ayipli-hizmetten-kaynakli-tuketici-hukuku-davalari',
    title: 'Ayıplı Mal ve Ayıplı Hizmetten Kaynaklı Tüketici Hukuku Davaları',
    seoTitle: 'Ayıplı Mal ve Hizmet Davaları',
    type: 'blog',
    category: 'Tüketici Hukuku',
    categoryEn: 'Consumer Law',
    excerpt:
      'Ayıplı mal ve ayıplı hizmet kavramları, tüketicinin seçimlik hakları, zamanaşımı ve bildirim süreleri ile Tüketici Hakem Heyeti başvuru usulü.',
    seoDescription:
      '6502 sayılı TKHK kapsamında ayıplı mal ve ayıplı hizmet: seçimlik haklar, zamanaşımı, ayıp bildirimi ve Tüketici Hakem Heyeti başvuru usulü.',
    publishedAt: '2026-12-04T07:00:00.000Z',
    content: doc(
      h('h2', 'Mehazlar'),
      ul([
        ['6502 Sayılı Tüketicinin Korunması Hakkında Kanun', ' (Özel Kanun)'],
        ['Tüketici Hakem Heyetleri Yönetmeliği', ' (Başvuru Usulleri mevcut)'],
        ['6098 Sayılı Türk Borçlar Kanunu', ' (Genel Kanun)'],
      ]),

      h('h2', 'Ayıplı Mal - Ayıplı Hizmet Nedir?'),
      pr(
        b('Ayıplı Mal'),
        text(' (TKHK m.8) - '),
        b('Ayıplı Hizmet'),
        text(' (TKHK m.13) ayrımı tüketici hukuku davalarını ilgilendiren teknik ve önemli bir ayrımdır.'),
      ),
      p(
        'Ayıplı Mal, kanundaki tanımı uyarınca: “Tüketiciye teslimi anında, taraflarca kararlaştırılmış olan örnek ya da modele uygun olmaması ya da objektif olarak sahip olması gereken özellikleri taşımaması nedeniyle sözleşmeye aykırı olan maldır. Ambalajında, etiketinde, tanıtma ve kullanma kılavuzunda, internet portalında ya da reklam ve ilanlarında yer alan özelliklerinden bir veya birden fazlasını taşımayan; satıcı tarafından bildirilen veya teknik düzenlemesinde tespit edilen niteliğe aykırı olan; muadili olan malların kullanım amacını karşılamayan, tüketicinin makul olarak beklediği faydaları azaltan veya ortadan kaldıran maddi, hukuki veya ekonomik eksiklikler içeren mallar da ayıplı olarak kabul edilir.”',
      ),
      p(
        'Ayıplı Hizmet, kanundaki tanımı uyarınca: “Sözleşmede belirlenen süre içinde başlamaması veya taraflarca kararlaştırılmış olan ve objektif olarak sahip olması gereken özellikleri taşımaması nedeniyle sözleşmeye aykırı olan hizmettir. Hizmet sağlayıcısı tarafından bildirilen, internet portalında veya reklam ve ilanlarında yer alan özellikleri taşımayan ya da yararlanma amacı bakımından değerini veya tüketicinin ondan makul olarak beklediği faydaları azaltan veya ortadan kaldıran maddi, hukuki veya ekonomik eksiklikler içeren hizmetler ayıplıdır.”',
      ),
      pr(
        text('Uygulamada “'),
        b('Açık Ayıp - Gizli Ayıp'),
        text(
          '” şeklinde bir ayrım söz konusudur. Bu hususta, satın alınan maldaki ayıp; açık ayıp veya sonradan kullanımla birlikte ortaya çıkan gizli ayıp şeklinde olabilir. Maldaki ayıbın açık ayıp veya gizli ayıp olması; ayıp ihbarı, zamanaşımı süresi ve bu nedenle seçimlik hakların kullanılması yönünden son derece önemlidir. Ayıbın açıkça görüldüğü veya basit bir inceleme ile hemen anlaşılabilecek ayıplar “',
        ),
        b('açık ayıplardır'),
        text('”. Malın tesliminden sonra veya malın kullanılması ile birlikte ortaya çıkan ayıplara ise “'),
        b('gizli ayıp'),
        text('” denir.'),
      ),

      h('h2', 'Ayıplı Maldan Sorumluluk'),
      p('En temelde: “Satıcı, malı satış sözleşmesine uygun olarak tüketiciye teslim etmekle yükümlüdür.” (TKHK m.9/1)'),
      p(
        'Kanun, belli durumlarda satıcının sorumluluğunun doğmayacağını belirten istisna hükümler de getirmiştir: “Satıcı, kendisinden kaynaklanmayan reklam yoluyla yapılan açıklamalardan haberdar olmadığını ve haberdar olmasının da kendisinden beklenemeyeceğini veya yapılan açıklamanın içeriğinin satış sözleşmesinin akdi anında düzeltilmiş olduğunu veya satış sözleşmesi kurulma kararının bu açıklama ile nedensellik bağı içinde olmadığını ispatladığı takdirde açıklamanın içeriği ile bağlı olmaz.” (TKHK m.9/2)',
      ),
      p(
        'Dolayısıyla, işin aslı satıcının ayıplı maldan tüketiciye karşı sorumlu olduğudur. Ancak belli istisnai durumlarda bu durumun satıcı tarafından ispat edilmesi halinde, satıcı tüketiciye karşı ayıplı maldan doğabilecek sorumluluğundan kurtulacaktır.',
      ),

      h('h2', 'Süre ve İspat Mevzuu'),
      p(
        '“Teslim tarihinden itibaren altı ay içinde ortaya çıkan ayıpların, teslim tarihinde var olduğu kabul edilir. Bu durumda malın ayıplı olmadığının ispatı satıcıya aittir. Bu karine (doğruluğu kabul edilen/varsayılan olgu), malın veya ayıbın niteliği ile bağdaşmıyor ise uygulanmaz.” (TKHK m.10/1) Bu hükümle, tüketici lehine bir hüküm getirilerek kısa sürede (kanuna göre 6 ay) ortaya çıkacak ayıplarda, ayıbın malın teslim tarihinde var olduğu kanunen kabul edilecek ve malın ayıplı olmadığının ispatı aranacak, bu ispat yükü de satıcı taraf üzerinde olacaktır.',
      ),
      p(
        '“Tüketicinin, sözleşmenin kurulduğu tarihte ayıptan haberdar olduğu veya haberdar olmasının kendisinden beklendiği hâllerde, sözleşmeye aykırılık söz konusu olmaz. Bunların dışındaki ayıplara karşı tüketicinin seçimlik hakları saklıdır.” (TKHK m.10/2) Bu hükümle, tüketicinin ayıbı bildiği yahut bilmesi gereken haller söz konusu olduğunda satıcı tarafın yine ayıptan sorumlu tutulması kanun tarafından hakkaniyete uygun görülmemiştir. Dolayısıyla bu gibi durumlarda kanun hükmü, satıcının ayıptan sorumluluğuna gidilemeyeceği yönündedir.',
      ),

      h('h2', 'Ayıplı Mal Halinde Tüketicinin Seçimlik Hakları'),
      p(
        'Malın ayıplı çıkması halinde tüketici, kanunun kendisine tanıdığı aşağıdaki haklardan bir tanesini seçip, bu durumu karşı tarafa tek taraflı bildirimde bulunarak iletmelidir. Böylece karşı taraf, tüketicinin seçimlik hak talebinin gereğini yerine getirme yükümlülüğü altına girmektedir.',
      ),
      p('Tüketicinin Seçimlik Hakları (TKHK m.11/1):'),
      ol([
        'Sözleşmeden Dönme ve Bedel İadesi',
        'Satılanı Alıkoyup Ayıp Oranında Bedelden İndirim İsteme',
        'Aşırı Bir Masrafı Gerektirmediği Takdirde Ücretsiz Onarım Hakkını Kullanma',
        'İmkan Varsa Ayıplı Olan Malı, Ayıpsız Misli ile Değiştirme',
      ]),
      p('şeklindedir.'),
      p(
        '“Tüketici, bu seçimlik haklarla birlikte genel hükümlere göre (Türk Borçlar Kanunu) tazminat talebinde de bulunabilir.” (TKHK m.11/6) Kanun, tüketici hukukundan kaynaklı uyuşmazlıklarda, genel hükümlere bir atıfta bulunarak, genel hükümlere göre tazminat talebinde bulunabilme imkanının da yolunu açmıştır.',
      ),
      p(
        'Seçimlik hakların kullanılması nedeniyle ortaya çıkan tüm masraflar, tüketicinin seçtiği hakkı yerine getiren tarafça karşılanır. Bu hususta, tüketiciye herhangi bir masraf yüklemesi yapılamaz.',
      ),
      p(
        '“Ücretsiz onarım veya malın ayıpsız misli ile değiştirilmesi hakları üretici veya ithalatçıya karşı da kullanılabilir. Yukarıdaki hakların yerine getirilmesi konusunda satıcı, üretici ve ithalatçı müteselsilen (birlikte) sorumludur. Üretici veya ithalatçı, malın kendisi tarafından piyasaya sürülmesinden sonra ayıbın doğduğunu ispat ettiği takdirde sorumlu tutulmaz.” (TKHK m.11/2) Aksi her türlü durumda, tüketicinin talebini yerine getirmekle kanunen yükümlüdürler.',
      ),
      p(
        '“Ücretsiz onarım veya malın ayıpsız misli ile değiştirilmesinin satıcı için orantısız güçlükleri beraberinde getirecek olması hâlinde tüketici, sözleşmeden dönme veya ayıp oranında bedelden indirim haklarından birini kullanabilir. Orantısızlığın tayininde malın ayıpsız değeri, ayıbın önemi ve diğer seçimlik haklara başvurmanın tüketici açısından sorun teşkil edip etmeyeceği gibi hususlar dikkate alınır.” (TKHK m.11/3) Bu düzenleme, her somut olayın özelliğine göre kendi içinde değerlendirilmelidir.',
      ),
      p(
        '“Ücretsiz onarım veya malın ayıpsız misli ile değiştirilmesi haklarından birinin seçilmesi durumunda bu talebin satıcıya, üreticiye veya ithalatçıya yöneltilmesinden itibaren azami otuz (30) iş günü, konut ve tatil amaçlı taşınmazlarda ise altmış (60) iş günü içinde yerine getirilmesi zorunludur.” (TKHK m.11/4) Ancak, Satış Sonrası Hizmetler Yönetmeliği eki listede yer alan mallara ilişkin, tüketicinin ücretsiz onarım talebi, yönetmelikte belirlenen azami tamir süresi (20 gün) içinde yerine getirilir. Aksi hâlde tüketici diğer seçimlik haklarını kullanmakta serbesttir. Süre mevzusu, usulen çok önemli olup; bu kurallara mutlaka riayet edilmesi gerekmektedir.',
      ),
      pr(
        text(
          '“Tüketicinin sözleşmeden dönme veya ayıp oranında bedelden indirim hakkını seçtiği durumlarda, ödemiş olduğu bedelin tümü veya bedelden yapılan indirim tutarı ',
        ),
        b('derhâl'),
        text(
          ' tüketiciye iade edilir.” (TKHK m.11/5) Bu gibi durumlarda “derhal” kavramını somut olayın özelliklerine göre değerlendirmek gerekmektedir. Ancak uygulamada, kimi satıcıların ve firmaların, tüketicileri mağdur edecek boyutta geç sürede geri ödeme yaptıkları bilinmektedir. Böyle olaylarda, tüketicinin bilinçli davranıp, sürelere riayet edip bu farkındalıkla hareket etmesi kendi yararına olacaktır.',
        ),
      ),

      h('h2', 'Ayıplı Mal Halinde Zamanaşımı'),
      p(
        '“Kanunlarda veya taraflar arasındaki sözleşmede daha uzun bir süre belirlenmediği takdirde, ayıplı maldan sorumluluk, ayıp daha sonra ortaya çıkmış olsa bile, malın tüketiciye teslim tarihinden itibaren iki (2) yıllık zamanaşımına tabidir. Bu süre konut veya tatil amaçlı taşınmaz mallarda taşınmazın teslim tarihinden itibaren beş (5) yıldır.” (TKHK m.12/1) Bu hususta, sürelerin başlangıç tarihine dikkat edilmelidir. Zamanaşımı süresi, malın teslim tarihinden itibaren başlayacaktır. Yani, bu süre geçtikten sonra bir ayıp ortaya çıktığı takdirde, satıcının sorumluluğuna gidilemeyecektir.',
      ),
      p(
        '“Bu Kanunun 10 uncu maddesinin üçüncü fıkrası saklı olmak üzere ikinci el satışlarda satıcının ayıplı maldan sorumluluğu bir yıldan, konut veya tatil amaçlı taşınmaz mallarda ise üç yıldan az olamaz.” (TKHK m.12/2) Bu hüküm gereğince bir istisna belirtilerek, ikinci el satışlarda zamanaşımı süresinin daha kısa olacağı ifade edilmiştir.',
      ),
      p(
        '“Ayıp, ağır kusur ya da hile ile gizlenmişse zamanaşımı hükümleri uygulanmaz.” (TKHK m.12/3) Bu hükümle, ayıplı mal satışında satıcının ağır kusurunun yahut hilesinin söz konusu olduğu durumlar zamanaşımı kapsamına sokulmamıştır. Dolayısıyla bu durumlarda, herhangi bir süre sınırı olmaksızın satıcının ayıplı maldan sorumluluğuna gidilebilecektir.',
      ),

      h('h2', 'Ayıplı Hizmetten Sorumluluk'),
      p('Olması gereken olarak: “Sağlayıcı, hizmeti sözleşmeye uygun olarak ifa etmekle yükümlüdür.” (TKHK m.14/1)'),
      p(
        '“Sağlayıcı, kendisinden kaynaklanmayan reklam yoluyla yapılan açıklamalardan haberdar olmadığını ve haberdar olmasının da kendisinden beklenemeyeceğini veya yapılan açıklamanın içeriğinin hizmet sözleşmesinin kurulduğu tarihte düzeltilmiş olduğunu veya hizmet sözleşmesinin kurulması kararının bu açıklama ile nedensellik bağı içermediğini ispatladığı takdirde açıklamanın içeriği ile bağlı olmaz.” (TKHK m.14/2) Bu hüküm gereğince, hizmeti sağlayan belirli durumları ispatladığı takdirde tüketiciye karşı ayıplı hizmet sorumluluğundan kurtulacaktır. Ancak aksi tüm durumlarda bu sorumluluğu gündeme gelecektir.',
      ),

      h('h2', 'Ayıplı Hizmet Halinde Tüketicinin Seçimlik Hakları'),
      p(
        'Hizmetin ayıplı ifa edildiği (yapıldığı) durumlarda tüketici, aşağıda sayılacak haklarından birini kullanmakta serbesttir. Sağlayıcı, tüketicinin tercih ettiği talebi yerine getirmekle yükümlüdür. Aksi durum kanuna aykırı hareket teşkil edecektir.',
      ),
      p('Tüketicinin Seçimlik Hakları (TKHK m.15/1):'),
      ol([
        'Hizmetin Yeniden Görülmesi',
        'Hizmet Sonucu Ortaya Çıkan Eserin Ücretsiz Onarımı',
        'Ayıp Oranında Bedelden İndirim',
        'Sözleşmeden Dönme & Bedel İadesi',
      ]),
      p('şeklindedir.'),
      p(
        '“Seçimlik hakların kullanılması nedeniyle ortaya çıkan tüm masraflar sağlayıcı tarafından karşılanır.” (TKHK m.15/1) Dolayısıyla, bu süreç işletilirken karşı tarafın, tüketiciden herhangi bir isim altında bedel talep etme hakkı kanunen yoktur. Uygulamada farklı adlar altında talep edilen bedeller kanuna aykırı ve hukuksuz taleplerdir. Bu hususta tüketici dikkatli ve bilinçli hareket edip herhangi bir ödemede bulunmamalıdır.',
      ),
      p(
        '“Tüketici, bu seçimlik haklarından biri ile birlikte Türk Borçlar Kanunu hükümleri uyarınca tazminat da talep edebilir.” (TKHK m.15/1) Kanun, tüketici hukukundan kaynaklı uyuşmazlıklarda, genel hükümlere bir atıfta bulunarak, genel hükümlere göre tazminat talebinde bulunabilme imkanının da yolunu açmıştır.',
      ),
      p(
        '“Ücretsiz onarım veya hizmetin yeniden görülmesinin sağlayıcı için orantısız güçlükleri beraberinde getirecek olması hâlinde tüketici bu hakları kullanamaz. Orantısızlığın tayininde hizmetin ayıpsız değeri, ayıbın önemi ve diğer seçimlik haklara başvurmanın tüketici açısından sorun teşkil edip etmeyeceği gibi hususlar dikkate alınır.” (TKHK m.15/2) Bu hükümle, belirli durumlarda tüketicinin başvuramayacağı haklardan bahsedilmiştir. Bu durumun oluşabilmesi için değerlendirilecek kıstas ve hususlar kanun kapsamında açıklanmış olup; bu durumlar her somut olayın içinde özel olarak değerlendirmeye alınmalıdır.',
      ),
      pr(
        text(
          '“Tüketicinin sözleşmeden dönme veya ayıp oranında bedelden indirim hakkını seçtiği durumlarda, ödemiş olduğu bedelin tümü veya bedelden indirim yapılan tutar ',
        ),
        b('derhâl'),
        text(
          ' tüketiciye iade edilir.” (TKHK m.15/3) Bu gibi durumlarda “derhal” kavramını somut olayın özelliklerine göre değerlendirmek gerekmektedir. Ancak uygulamada, kimi satıcıların ve firmaların, tüketicileri mağdur edecek boyutta geç sürede geri ödeme yaptıkları bilinmektedir. Böyle olaylarda, tüketicinin bilinçli davranıp, sürelere riayet edip bu farkındalıkla hareket etmesi kendi yararına olacaktır.',
        ),
      ),
      p(
        '“Ücretsiz onarım veya hizmetin yeniden görülmesinin seçildiği hâllerde, hizmetin niteliği ve tüketicinin bu hizmetten yararlanma amacı dikkate alındığında, makul sayılabilecek bir süre içinde ve tüketici için ciddi sorunlar doğurmayacak şekilde bu talep sağlayıcı tarafından yerine getirilir. Her hâlükârda bu süre talebin sağlayıcıya yöneltilmesinden itibaren otuz (30) iş gününü geçemez. Aksi takdirde tüketici diğer seçimlik haklarını kullanmakta serbesttir.” (TKHK m.15/4) Bu hükümle birlikte, tüketiciye belli hakları kullanması bakımından bir serbesti tanınmış ve bahsi geçen hakların yerine getirilmesi hususunda sağlayıcı tarafa azami bir süre sınırı getirilmiştir. İlgili azami süre sınırı sağlayıcı tarafından aşıldığı takdirde tüketici herhangi bir gerekçe sunmadan diğer seçimlik haklarından birini kullanabilecektir.',
      ),

      h('h2', 'Ayıplı Hizmet Halinde Zamanaşımı'),
      p(
        '“Kanunlarda veya taraflar arasındaki sözleşmede daha uzun bir süre belirlenmediği takdirde, ayıplı hizmetten sorumluluk, ayıp daha sonra ortaya çıkmış olsa bile, hizmetin ifası tarihinden itibaren iki yıllık zamanaşımına tabidir.” (TKHK m.16/1) Bu hususta, sürenin başlangıç tarihine dikkat edilmelidir. Zamanaşımı süresi, ayıbın ortaya çıktığı tarihten itibaren başlayacaktır. Yani, bu süre geçtikten sonra bir ayıp ortaya çıktığı takdirde, sağlayıcının sorumluluğuna gidilemeyecektir.',
      ),
      p(
        '“Ayıp, ağır kusur ya da hile ile gizlenmişse zamanaşımı hükümleri uygulanmaz.” (TKHK m.16/2) Bu hükümle, ayıplı hizmet söz konusu olduğunda sağlayıcının ağır kusurunun yahut hilesinin söz konusu olduğu durumlar zamanaşımı kapsamına sokulmamıştır. Dolayısıyla bu durumlarda, herhangi bir süre sınırı olmaksızın sağlayıcının ayıplı hizmetten sorumluluğuna gidilebilecektir.',
      ),

      h('h2', 'Ayıplı Mal - Ayıplı Hizmet Durumlarında “Bildirim” Süresi Hususu'),
      p(
        'Ayıplı Mal ve Ayıplı Hizmet uyuşmazlıklarından kaynaklanan olaylara ilişkin Tüketicinin Korunması Hakkında Kanun’da “satıcıya ihbar süresine” ilişkin net bir düzenleme bulunmamaktadır.',
      ),
      p(
        'Ancak, aynı kanunun ilgili maddesinde: “Bu Kanunda hüküm bulunmayan hâllerde genel hükümler uygulanır.” (TKHK m.83/1) denilerek, boşluk bulunan durumlarda genel hükümlere atıfta bulunulmuştur. Dolayısıyla ilgili konudaki boşluk için genel hükümlere bakmak doğru olacaktır.',
      ),
      p(
        'Genel hüküm olan Türk Borçlar Kanunu’na bakıldığında: “Alıcı, devraldığı satılanın durumunu işlerin olağan akışına göre imkân bulunur bulunmaz gözden geçirmek ve satılanda satıcının sorumluluğunu gerektiren bir ayıp görürse, bunu uygun bir süre içinde ona bildirmek zorundadır.” (TBK m.223/1) Bu hükümle, işlerin olağan akışına göre imkan bulur bulmaz gözden geçirme yükümlülüğü ve ortaya çıkan ayıplar için “uygun süre” de bildirimin gerektiği şartını görüyoruz. Dolayısıyla “açık ayıplar” için bu hükmün uygulama bulacağını söyleyebiliriz.',
      ),
      p(
        '“Alıcı gözden geçirmeyi ve bildirimde bulunmayı ihmal ederse, satılanı kabul etmiş sayılır.” (TBK m.223/2) Bu durumda, tüketici üzerine düşen asgari inceleme, kontrol etme ve bildirimde bulunma yükümlülüğünü ihmal ederse, malı yahut hizmeti o haliyle kabul etmiş sayılacaktır. Buna rağmen dava yoluna gitmesi mahkemeler tarafından hakkaniyete ve kanuna aykırı kabul edilebilecektir.',
      ),
      p(
        '“Ancak, satılanda olağan bir gözden geçirmeyle ortaya çıkarılamayacak bir ayıp bulunması hâlinde, bu hüküm uygulanmaz. Bu tür bir ayıbın bulunduğu sonradan anlaşılırsa, hemen satıcıya bildirilmelidir; bildirilmezse satılan bu ayıpla birlikte kabul edilmiş sayılır.” (TBK m.223/2) Bu düzenlemede ise “gizli ayıba” dair istisnai bir hüküm tanzim edilmiştir. Bu ihtimalde kanun, tüketiciye durumu “derhal” satıcıya bildirmesi yükümünü getirmiştir. “Derhal” bildirimden ne anlaşılması gerektiği mahkeme kararlarında ve uygulamada somut olayın özelliklerine göre farklı yorumlanabilmektedir. Bu hususta vakit kaybetmeksizin harekete geçmek ve avukat yardımı almak hak kayıplarının önüne geçmek için mantıklı olacaktır.',
      ),

      h('h2', 'Tüketici Hakem Heyeti Başvuru Usulü'),
      p(
        '2023 yılı için yapılacak başvurularda değeri 66.000 TL (altmış altı bin) Türk Lirasının altında bulunan uyuşmazlıklarda, İl veya İlçe Tüketici Hakem Heyetleri görevlidir.',
      ),
      p(
        'İl Tüketici Hakem Heyetleri il sınırları içinde, İlçe Tüketici Hakem Heyetleri ise ilçe sınırları içinde yetkilidir. Tüketici Hakem Heyeti kurulmayan ilçelerde Bakanlıkça o ilçe için belirlenen Tüketici Hakem Heyeti yetkilidir. Başvurular, tüketicinin yerleşim yerinin bulunduğu veya tüketici işleminin yapıldığı yerdeki Tüketici Hakem Heyetine yapılabilir. Başvuru yapılabilecek ilçede Tüketici Hakem Heyetinin kurulmamış olması halinde, başvurular o ilçe kaymakamlığına yapılabilir.',
      ),
      p(
        'Başvurular elden veya posta yoluyla yapılabildiği gibi elektronik ortamdan da E-Devlet & TÜBİS (Tüketici Bilgi Sistemi) aracılığıyla yapılabilmektedir.',
      ),
      p(
        'Tarafların, İcra ve İflas Kanunundaki hakları saklı kalmak kaydıyla; değeri 66.000 TL (altmış altı bin) Türk Lirasının altında bulunan uyuşmazlıklarda tüketici hakem heyetlerine başvuru usulen zorunludur. Bu değerin altındaki olaylar için dava yoluna direkt gidilemez. Bu değer ve üzerindeki uyuşmazlıklar için tüketici hakem heyetlerine başvuru yapılamaz. Direkt dava yoluna gidilmelidir. Tüketici hakem heyetine yapılacak başvurularda, başvuru tarihindeki parasal sınır dikkate alınır.',
      ),
      p(
        'Tüketici hakem heyetinin verdiği karar İİK (İcra İflas Kanunu) hükümleri uyarınca ilam niteliğindedir. Karşı tarafça yerine getirilmesi zorunludur, icrası gerekir. İtiraz, icrayı kural olarak durdurmaz ancak itiraz edilirken bu hususta karar verilmesi tedbiren istenebilir.',
      ),
      p(
        'Tüketici hakem heyetinin kararına karşı 15 günlük süre içerisinde Tüketici Mahkemesine itiraz edilebilir. Mahkemenin bu hususta verdiği karar kesindir. Tüketici, itiraz sürecinde harçtan muaftır ancak gider avansı (mahkeme masrafı) ödemesi gerekmektedir.',
      ),
      p(
        'TKHK m.73/A gereği tüketici uyuşmazlıklarında arabuluculuk dava şartı söz konusu ancak tüketici hakem heyeti başvuruları ve buradan çıkan kararlara karşı itirazlarda arabuluculuk şartı aranmıyor. Dolayısıyla maddede belirlenen istisnalar dışında tüketici hukuku uyuşmazlıklarında dava yoluna gitmeden arabuluculuğa başvurmak usulen dava şartıdır ve mutlaka yerine getirilmelidir.',
      ),
    ),
  },
]
