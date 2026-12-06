/**
 * Practice areas, based on the office website draft (Dec 2026); the last five were added later
 * from the FAQ report.
 * Used by the seed and by scripts/update-practice-areas.ts so both stay in step.
 * `icon` keys must match the options in src/collections/PracticeAreas.ts.
 */
import { doc, h, p, ul } from './lexical'

type AreaIcon =
  | 'house'
  | 'briefcase'
  | 'family'
  | 'scroll'
  | 'gavel'
  | 'company'
  | 'file'
  | 'shield'
  | 'umbrella'
  | 'handshake'
  | 'landmark'
  | 'coins'
  | 'heart'
  | 'globe'
  | 'person'
  | 'apartment'
  | 'key'
  | 'laptop'
  | 'lightbulb'
  | 'card'
  | 'health'

type AreaText = { title: string; summary: string; content: ReturnType<typeof doc> }
type Area = AreaText & { icon: AreaIcon; formerSlugs?: string[] }

const SERVICES = 'Bu alandaki hizmetler'

export const PRACTICE_AREAS: Area[] = [
  {
    title: 'Gayrimenkul Hukuku',
    icon: 'house',
    formerSlugs: ['kira-ve-gayrimenkul-hukuku'],
    summary: 'Tapu iptali ve tescil, ortaklığın giderilmesi, ecrimisil, müdahalenin men’i, şufa ve geçit hakkı davaları ile taşınmaz sözleşmelerinden doğan uyuşmazlıkların takibi.',
    content: doc(
      p(
        'Gayrimenkul hukuku, taşınmazlara ilişkin her türlü işlemde tarafların sahip olduğu yasal hakları ve bu hakların sınırlarını ele alan hukuk dalıdır. Ev, arsa, arazi, iş yeri ve inşaat gibi taşınmaz mülkiyetine konu olan varlıklarla ilgili uyuşmazlıklar bu alanda değerlendirilir.',
      ),
      p(
        'Kira ilişkisinden doğan uyuşmazlıklar Kira Hukuku, apartman ve site yönetimine ilişkin konular ise Kat Mülkiyeti Hukuku sayfasında ayrıca ele alınmaktadır.',
      ),
      h('h2', SERVICES),
      ul([
        'Tapu iptali ve tescil davaları',
        'Ortaklığın giderilmesi (izale-i şuyu) ve yolsuz tescilin düzeltilmesi davaları',
        'Müdahalenin men’i davaları',
        'Ecrimisil (haksız işgal tazminatı) davaları',
        'Şufa (önalım) davaları',
        'Tasarrufun iptali davaları',
        'Gayrimenkul sözleşmelerinden doğan alacak davaları',
        'Zilyetliğin korunmasına ilişkin davalar',
        'İpotek ve rehin davaları',
        'Geçit hakkı davaları',
        'Kat mülkiyeti ve kat irtifakından doğan uyuşmazlıklar',
        'Taşınmazlara ilişkin diğer davalar',
      ]),
    ),
  },
  {
    title: 'İş Hukuku',
    icon: 'briefcase',
    summary: 'İşe iade, kıdem ve ihbar tazminatı, fazla mesai ve diğer işçilik alacakları ile iş kazası davalarında işçi ve işverenlere danışmanlık ve dava takibi.',
    content: doc(
      p(
        'İş hukuku, işçi ile işveren arasındaki ilişkileri, tarafların karşılıklı hak ve yükümlülüklerini ve işyerine ilişkin mevzuatı konu alır. Bireysel iş hukuku; çalışma şartları, ücret ve prim ödemeleri, sosyal haklar, fesih sonucu doğan tazminatlar ile iş sağlığı ve güvenliği gibi konuları kapsar.',
      ),
      p(
        'Toplu iş hukuku ise sendikal faaliyetler, toplu iş sözleşmeleri, grev ve lokavt gibi işçi ya da işverenin bir örgüt adına yer aldığı durumları inceler.',
      ),
      h('h2', SERVICES),
      ul([
        'İşe iade davaları',
        'İşçilik alacağı davaları (ücret, kıdem ve ihbar tazminatı, fazla mesai, hafta tatili, UBGT ve yıllık izin ücreti, kötü niyet ve ayrımcılık tazminatı)',
        'Asıl işveren ile alt işveren (taşeron) ilişkisinden doğan davalar',
        'İş kazası ve meslek hastalığından doğan maddi ve manevi tazminat davaları',
        'Sendikal ilişkilerden doğan davalar',
        'İşçi ile işveren arasındaki diğer uyuşmazlıklar',
        'İş Kanunu’nun uygulanmasına yönelik danışmanlık',
        'İş sağlığı ve güvenliği konusunda işçi ve işverenlere destek',
        'İş sözleşmeleri ile işyeri yönetmeliklerinin hazırlanması ve incelenmesi',
      ]),
    ),
  },
  {
    title: 'Aile Hukuku',
    icon: 'family',
    summary: 'Anlaşmalı ve çekişmeli boşanma, velayet, nafaka ve mal rejimi davaları ile aile içi şiddete karşı koruma tedbiri taleplerinde danışmanlık ve takip.',
    content: doc(
      p(
        'Aile hukuku, medeni hukukun aile ile ilgili konuları düzenleyen dalıdır ve temel kaynağını Türk Medeni Kanunu oluşturur. Nişanlanma, evlenme, boşanma, mal rejimleri, aile konutu, soybağı, evlat edinme, velayet ve nafaka bu alanın başlıca konularıdır; kadın ve çocuk hakları da aile hukukunun ilgi alanı içinde yer alır.',
      ),
      h('h2', SERVICES),
      ul([
        'Nişanlanma ve nişanın bozulmasına ilişkin davalar',
        'Anlaşmalı boşanma davaları',
        'Çekişmeli boşanma davaları',
        'Aile içi şiddete karşı koruma ve tedbir talepleri',
        'Velayet davaları',
        'Nafaka davaları',
        'Eşler arasındaki mal rejimi davaları',
        'Aile konutuna ilişkin davalar',
        'Soybağının reddi ve düzeltilmesi davaları',
        'Babalık davaları',
        'Evlat edinme davaları',
      ]),
    ),
  },
  {
    title: 'Miras Hukuku',
    icon: 'scroll',
    summary: 'Veraset ilamı, mirasın paylaşımı, vasiyetnamenin iptali, tenkis, muris muvazaası ve mirasın reddi davalarında mirasçılara danışmanlık ve dava takibi.',
    content: doc(
      p(
        'Miras hukuku, bir kişinin ölümü ya da gaipliğine karar verilmesi hâlinde geride bıraktığı malvarlığının kimlere, hangi oranda ve nasıl geçeceğini düzenler. Bu intikal sürecinin esas ve usullerini belirlerken mirasçıların haklarını da açıklığa kavuşturur.',
      ),
      h('h2', SERVICES),
      ul([
        'Mirasçılık belgesi (veraset ilamı) ve miras paylarına ilişkin davalar',
        'Vasiyetnamenin iptali davaları',
        'Tenkis davaları',
        'Muris muvazaası davaları',
        'Terekenin tespiti davaları',
        'Mirasçılıktan çıkarmanın iptali davaları',
        'Ortaklığın giderilmesi davaları',
        'Mirasın denkleştirilmesi davaları',
        'Miras sözleşmesinin iptaline ilişkin davalar',
        'Mirasın reddi ve ret kararının iptaline ilişkin davalar',
      ]),
    ),
  },
  {
    title: 'Ceza Hukuku',
    icon: 'gavel',
    summary: 'Soruşturma ve kovuşturma aşamalarında şüpheli, sanık ve mağdurlara hukuki yardım: suç duyurusu, ifade ve sorgu süreçleri, müdafilik ve katılan vekilliği.',
    content: doc(
      p(
        'Ceza hukuku; hangi davranışların suç sayılacağını, bu davranışların hangi koşullarda suç oluşturacağını ve karşılığında uygulanacak yaptırımları belirleyen hukuk dalıdır. Soruşturma ve kovuşturma boyunca izlenecek usul kuralları da bu alanın konusudur.',
      ),
      h('h2', SERVICES),
      ul([
        'Şikâyet ve suç duyurusu işlemleri',
        'Şikâyetçi ve katılan vekili olarak ceza davalarının takibi',
        'Şüpheli ve sanık müdafi olarak savunma ve hukuki yardım',
        'Kolluk ifadesi, savcılık ifadesi ve sulh ceza hâkimliği sorgusuna katılım',
        'Asliye ceza ve ağır ceza mahkemelerindeki süreçler',
        'Çocuk mahkemesi ve çocuk ağır ceza mahkemesindeki süreçler',
        'İcra ceza mahkemesindeki süreçler',
        'İnfaz hukuku kapsamındaki işlemler',
        'Adli sicil (sabıka) kaydına ilişkin işlemler',
        'Anayasa Mahkemesi’ne bireysel başvuru',
        'Avrupa İnsan Hakları Mahkemesi’ne başvuru',
      ]),
    ),
  },
  {
    title: 'Ticaret Hukuku',
    icon: 'company',
    summary: 'Şirket kuruluşu ve kurumsal işleyiş, ticari sözleşmeler, çek ve senet alacakları ile ortaklar arasındaki uyuşmazlıklarda danışmanlık ve dava takibi.',
    content: doc(
      p(
        'Ticaret hukuku; ticari işletmeleri, ticaret şirketlerinin kuruluşunu, işleyişini ve sona ermesini, kıymetli evrakı ve sigorta ilişkilerini düzenleyen özel hukuk dalıdır. Ticari işletme hukuku, şirketler hukuku, kıymetli evrak hukuku ve sigorta hukuku alanlarında danışmanlık ve dava takibi yürütülür.',
      ),
      h('h2', SERVICES),
      ul([
        'Ticari davaların açılması ve takibi',
        'Çek, bono ve poliçe alacaklarının dava ve icra yoluyla tahsili',
        'Şirket esas sözleşmesinin hazırlanması',
        'Şirket kuruluşu için belgelerin hazırlanması ve resmî başvurular',
        'Şirketlerin kurumsal işleyişine ilişkin danışmanlık',
        'Şirketler hukukundan doğan dava ve uyuşmazlıklarda temsil',
        'Ticari sözleşmelerin hazırlanması, incelenmesi ve revize edilmesi',
        'Yönetim kurulu kararları ile genel kurul işlemlerinin incelenmesi',
        'Şirketlere KVKK kapsamında danışmanlık',
        'Sermaye artırımı ve azaltımı işlemlerinde danışmanlık',
        'Ortaklıktan çıkma ve çıkarılma davaları',
        'Birleşme, bölünme ve devralma işlemleri',
        'Şirket tasfiyesi süreçleri',
        'Haksız rekabetten doğan davalar',
      ]),
    ),
  },
  {
    title: 'İcra ve İflas Hukuku',
    icon: 'file',
    summary: 'İcra takiplerinin başlatılması ve yürütülmesi, borca itiraz, itirazın iptali, menfi tespit ve istirdat davaları ile ihtiyati haciz süreçlerinde destek.',
    content: doc(
      p(
        'İcra ve iflas hukuku, alacaklı ile borcunu ödemeyen borçlu arasındaki ilişkiyi ve alacağın devlet gücüyle nasıl tahsil edileceğini düzenler. Takibin başlatılması kadar hangi yolla ve hangi usulle yürütüleceği de sonucu doğrudan etkiler.',
      ),
      h('h2', SERVICES),
      ul([
        'İcra dosyalarının takibi',
        'İcra takibine ve borca itiraz',
        'İtirazın iptali davaları',
        'İtirazın kaldırılması davaları',
        'İstihkak davaları',
        'İhtiyati haciz talepleri ve ihtiyati hacze itiraz',
        'Borçtan kurtulma davaları',
        'Menfi tespit davaları',
        'İstirdat davaları',
        'İflas süreçleri ve konkordato',
      ]),
    ),
  },
  {
    title: 'Tüketici Hukuku',
    icon: 'shield',
    summary: 'Ayıplı mal ve hizmet, kredi, abonelik ve mesafeli satış uyuşmazlıklarında tüketici hakem heyeti başvuruları ve tüketici mahkemesindeki davaların takibi.',
    content: doc(
      p(
        'Tüketici hukuku; tüketicinin sağlığını, güvenliğini ve ekonomik çıkarlarını korumayı, zararlarının giderilmesini ve bilinçlendirilmesini amaçlayan, “tüketici hakları” temelinde şekillenen hukuk dalıdır. Bu hakların kapsamını ve korunma yollarını düzenler.',
      ),
      h('h2', SERVICES),
      ul([
        'Tüketici hakem heyetine başvuru',
        'Tüketici mahkemesinde dava açılması',
        'Hakem heyeti kararlarına itiraz',
        'Rekabet Kurumu ve Reklam Kurulu nezdinde başvurular',
        'Ayıplı mal ve ayıplı hizmetten doğan uyuşmazlıklar',
        'Devre tatil ve devre mülk sözleşmelerinden doğan uyuşmazlıklar',
        'Konut finansmanı ve tüketici kredisi sözleşmelerinden doğan uyuşmazlıklar',
        'Garantili mallara ilişkin uyuşmazlıklar',
        'Mesafeli ve taksitle satış sözleşmelerinden doğan uyuşmazlıklar',
        'Kredi kartı ve abonelik sözleşmelerinden doğan uyuşmazlıklar',
        'Paket tur ve tatil sözleşmelerinden doğan uyuşmazlıklar',
      ]),
    ),
  },
  {
    title: 'Sigorta Hukuku',
    icon: 'umbrella',
    summary: 'Trafik kazasından doğan maddi ve manevi tazminat, kasko, hayat ve ferdi kaza sigortası talepleri ile sigorta şirketlerinin rücu davalarında takip.',
    content: doc(
      p(
        'Sigorta hukuku, sigorta ilişkisinde tarafların birbirlerine karşı borç ve yükümlülüklerini ve bu ilişkiden doğan uyuşmazlıklarda izlenecek yolları düzenler. Bireylerin özel menfaatlerini çeşitli risklere karşı güvenceye alan özel sigortalar ile kanunla kurulan sosyal sigortalar olmak üzere iki ana kola ayrılır.',
      ),
      h('h2', SERVICES),
      ul([
        'Sigortadan doğan alacak ve tazminat davaları',
        'Hayat ve maluliyet sigortası davaları',
        'Trafik kazalarından doğan tazminat davaları',
        'Ferdi kaza sigortası davaları',
        'Kasko, havacılık ve deniz sigortası uyuşmazlıkları',
        'Kaza sigortalarına ilişkin maddi ve manevi tazminat talepleri',
        'Sel, yangın ve deprem gibi afetlerden doğan sigorta alacaklarının takibi',
        'Sigorta sözleşmelerinin hazırlanması, feshi ve cayma işlemleri',
        'Poliçelerin mevzuata uygunluğu konusunda danışmanlık',
        'Sözleşme yükümlülüklerinin ihlalinden doğan uyuşmazlıklar',
        'Sigorta şirketlerinin rücu davaları',
      ]),
    ),
  },
  {
    title: 'Sözleşmeler ve Borçlar Hukuku',
    icon: 'handshake',
    summary: 'Sözleşmelerin hazırlanması ve incelenmesi, sözleşmeye aykırılık, haksız fiil ve sebepsiz zenginleşmeden doğan alacak ve tazminat taleplerinin takibi.',
    content: doc(
      p(
        'Sözleşmeler ve borçlar hukuku, kişilerin özgür iradeleriyle sözleşme yapma serbestisini ve bu serbestinin sınırlarını düzenler; tarafların yükümlülüklerini belirler ve sözleşmeye aykırılık hâlinde başvurulacak yolları gösterir.',
      ),
      p(
        'Sözleşmelerin kurulması, geçerliliği, feshi ve iptali; edimlerin yerine getirilmemesi hâlinde talep edilebilecek haklar ve giderilebilecek zararların kapsamı bu alanın konusudur.',
      ),
      h('h2', SERVICES),
      ul([
        'Sözleşmelerin hazırlanması, incelenmesi ve revize edilmesi',
        'Haksız fiilden doğan maddi ve manevi tazminat talepleri',
        'Sebepsiz zenginleşmeden doğan talepler',
        'Sözleşmeden doğan uyuşmazlıklarda dava süreçlerinin yürütülmesi',
      ]),
      h('h3', 'Hazırlanan ve incelenen başlıca sözleşmeler'),
      ul([
        'Satış, ticari alım satım ve araç satış sözleşmeleri',
        'Taşınmaz satış vaadi sözleşmeleri',
        'Kira, eser ve hizmet sözleşmeleri',
        'Vekâlet, komisyon ve acentelik sözleşmeleri',
        'Franchising, dağıtım ve pazarlamacılık sözleşmeleri',
        'Taşıma ve sigorta sözleşmeleri',
        'Kredi, ödünç (karz) ve factoring sözleşmeleri',
        'Kefalet, garanti, rehin ve ipotek sözleşmeleri',
        'Bağışlama ve ölünceye kadar bakma sözleşmeleri',
        'Takas, önalım ve geri alım sözleşmeleri',
        'Adi ortaklık sözleşmeleri',
        'Gizlilik sözleşmeleri',
        'Miras taksim, evlilik ve evlat edinme sözleşmeleri',
      ]),
    ),
  },
  {
    title: 'İdare Hukuku',
    icon: 'landmark',
    summary: 'İdari işlemlere karşı iptal ve tam yargı davaları, kamulaştırma ve kamulaştırmasız el atma, kentsel dönüşüm, belediye cezaları ve kamu ihale davaları.',
    content: doc(
      p(
        'İdare hukuku, kişilere tanınan hak ve özgürlükler ile kamuya tanınan yetki ve ayrıcalıklar arasındaki dengeyi sağlayan, temeli Anayasa’da yer alan hukuk dalıdır. İdarenin örgütlenmesini ve faaliyetlerini kurallara bağlayarak kişilerin hak ve özgürlüklerini güvence altına alır.',
      ),
      h('h2', SERVICES),
      ul([
        'İptal davaları',
        'Tam yargı (tazminat) davaları',
        'İdari sözleşmelerden doğan uyuşmazlıklar',
        'Kamulaştırma ve kamulaştırmasız el atma davaları',
        'İdare aleyhine ecrimisil davaları',
        'Kentsel dönüşüm işlemlerine karşı açılan davalar',
        'Belediye cezalarına karşı iptal davaları',
        'İdarenin düzenleyici işlemlerinin iptali davaları',
        'Kamu ihale davaları',
      ]),
    ),
  },
  {
    title: 'Vergi Hukuku',
    icon: 'coins',
    summary: 'Vergi ve ceza ihbarnamelerine karşı davalar, uzlaşma görüşmeleri, vergi idaresine başvurular, gümrük vergisi uyuşmazlıkları ve vergi hacizlerinin takibi.',
    content: doc(
      p(
        'Vergi hukuku, devlet ile vatandaş arasındaki vergi ilişkisini; vergi ödevlerinin niteliğini, tahsil usullerini, vergi kabahat ve suçlarını ve vergi uyuşmazlıklarının idari ve yargısal yollarla çözümünü düzenler.',
      ),
      h('h2', SERVICES),
      ul([
        'Vergi davalarında dilekçelerin hazırlanması ve sürecin yürütülmesi',
        'Vergi idaresinin kestiği cezalara karşı idari başvurular',
        'Vergi uyuşmazlıklarının uzlaşma yoluyla çözümü',
        'Vergi ve ceza ihbarnamelerinin iptali davaları',
        'Vergi kabahatleri, suçları ve cezalarına ilişkin davalar',
        'Gümrük vergileri ve cezalarına ilişkin davalar',
        'Vergi alacağı için uygulanan hacizlerin takibi',
      ]),
    ),
  },
  {
    title: 'Sosyal Güvenlik Hukuku',
    icon: 'heart',
    summary: 'Hizmet tespiti, yaşlılık aylığı ve emeklilik, yurt dışı borçlanması, işsizlik ve genel sağlık sigortası konularında SGK başvuruları ve dava takibi.',
    content: doc(
      p(
        'Sosyal güvenlik hukuku; hastalık, iş kazası, meslek hastalığı, malullük, analık, işsizlik, yaşlılık ve ölüm gibi sosyal risklerin kişiler üzerindeki etkilerini gidermeyi amaçlayan kuralları kapsar.',
      ),
      h('h2', SERVICES),
      ul([
        'Sosyal Güvenlik Kurumu’na idari başvurular',
        'Hizmet tespit davaları',
        'Yaşlılık sigortası ve yaşlılık aylığının hesaplanmasına ilişkin davalar',
        'Yurt dışı hizmet borçlanması davaları',
        'Fiili hizmet süresi zammı davaları',
        'Hastalık ve analık sigortası davaları',
        'Ölüm sigortası davaları',
        'İşsizlik sigortası davaları',
        'Genel sağlık sigortası davaları',
        'Bireysel emeklilikle ilgili uyuşmazlıklar',
      ]),
    ),
  },
  {
    title: 'Yabancılar ve Vatandaşlık Hukuku',
    icon: 'globe',
    summary: 'Vatandaşlık, çalışma ve oturma izni başvuruları, yabancı mahkeme kararlarının tanınması ve tenfizi ile yabancıların taşınmaz ve şirket işlemleri.',
    content: doc(
      p(
        'Milletlerarası özel hukuk, yabancılık unsuru taşıyan özel hukuk ilişkilerinde uygulanacak hukuku, Türk mahkemelerinin yetkisini ve yabancı mahkeme kararlarının tanınması ile tenfizini konu alır.',
      ),
      p(
        'Onun bir alt dalı olan yabancılar hukuku ise yabancıların Türkiye’deki hukuki durumunu; vatandaşlık, çalışma ve oturma izni, vize, evlilik ve boşanma ile taşınmaz edinimi gibi işlemleri kapsar.',
      ),
      h('h2', SERVICES),
      ul([
        'Vatandaşlık başvurularının takibi',
        'Çalışma ve oturma izni başvurularının takibi',
        'Vatandaşlık başvurusunun reddine karşı iptal davaları',
        'Yabancı gerçek ve tüzel kişilerin taraf olduğu dava ve icra işlemleri',
        'Yabancıların Türkiye’de taşınmaz alım, satım ve kiralama işlemleri',
        'Yabancılara Türk miras hukuku konusunda danışmanlık',
        'Yabancı boşanma kararlarının tanınması ve tenfizi',
        'Yabancı mahkeme ve hakem kararlarının tanınması ve tenfizi',
        'Uluslararası sözleşmelerin yorumlanması',
        'Yabancıların Türkiye’de şirket kurması',
        'Yabancıların taraf olduğu sözleşmelerin hazırlanması ve uyuşmazlıkların çözümü',
      ]),
    ),
  },
  {
    title: 'Kişiler Hukuku',
    icon: 'person',
    summary: 'Nüfus kaydında isim ve yaş düzeltme, kişilik hakkı ihlalinden doğan tazminat, unutulma hakkı, vasi atanması ve gaiplik davalarında danışmanlık.',
    content: doc(
      p(
        'Kişiler hukuku, medeni hukukun kişilerin ehliyetlerini, kişisel durumlarını, hısımlık ilişkilerini, yerleşim yerini ve kişiliğin başlangıcı, sona ermesi ve korunmasını düzenleyen alt dalıdır. Eşitlik, özgürlük, kişiye saygı ve kişiliğin korunması bu alanın temel ilkeleridir.',
      ),
      p(
        'Hak ve fiil ehliyeti, adın korunması ve değiştirilmesi, gaiplik, kişisel durum sicili ile dernek ve vakıf gibi tüzel kişiler de kişiler hukukunun konuları arasındadır.',
      ),
      h('h2', SERVICES),
      ul([
        'İsim, soyisim ve yaş düzeltme davaları',
        'Adın haksız kullanımının önlenmesi davaları',
        'Unutulma hakkına ilişkin talepler',
        'Kişilik hakkına saldırının tespiti, önlenmesi ve durdurulması davaları',
        'Kişilik hakkı ihlalinden doğan maddi ve manevi tazminat davaları',
        'Hak ve fiil ehliyetine ilişkin davalar',
        'Gaiplik davaları',
        'Vasi atanması davaları',
        'Cinsiyet değişikliği davaları',
        'Tüzel kişiliğin kurulması, işleyişi ve sona ermesine ilişkin davalar',
        'Dernek ve vakıfların kuruluşu ve işleyişine ilişkin davalar',
      ]),
    ),
  },
  {
    title: 'Kat Mülkiyeti Hukuku',
    icon: 'apartment',
    summary: 'Aidat ve ortak gider alacakları, kat malikleri kurulu kararlarının iptali, yönetici ve yönetim planı uyuşmazlıkları ile kat karşılığı inşaat davaları.',
    content: doc(
      p(
        'Kat mülkiyeti, tamamlanmış bir yapının daire, büro, dükkân ve depo gibi bağımsız kullanılmaya elverişli bölümleri üzerinde kurulan mülkiyet hakkıdır. Eşya hukukunun bir alt dalı olan kat mülkiyeti hukuku; bu mülkiyeti, irtifak haklarını, diğer ayni hakları ve şerhleri konu alır.',
      ),
      h('h2', SERVICES),
      ul([
        'Kat mülkiyetinin kurulması ve devri davaları',
        'Arsa payının düzeltilmesi davaları',
        'Tapu kaydının iptali ve tescil davaları',
        'Bağımsız bölümün amacına aykırı kullanımında hâkimin müdahalesi',
        'Aidat ve gider payını ödemeyen kat maliki hakkında dava ve icra takibi',
        'Zararın giderilmesi davaları',
        'Bağımsız bölüme ve ortak yerlere müdahalenin önlenmesi davaları',
        'Yönetim planının değiştirilmesi davaları',
        'Kat malikleri kurulu kararlarının iptali davaları',
        'Mahkeme kararıyla yönetici atanması ve değiştirilmesi',
        'İşletme projesinin iptali davaları',
        'Yöneticinin sorumluluğundan ve hesap verme yükümlülüğünden doğan davalar',
        'Kat irtifakının sona erdirilmesi veya uzatılması davaları',
        'Apartman, site ve yönetim şirketlerine danışmanlık',
        'Kat karşılığı inşaat sözleşmesinden kat mülkiyetinin kurulmasına kadar tüm süreçlerin takibi',
      ]),
    ),
  },
  // the five areas below were added in December 2026, following the FAQ report
  {
    title: 'Kira Hukuku',
    icon: 'key',
    summary: 'Kira tespiti ve uyarlama, tahliye taahhüdü, ihtiyaç ve on yıllık uzama nedeniyle tahliye, kira alacağı ve depozito uyuşmazlıklarında kiraya veren ve kiracılara hukuki destek.',
    content: doc(
      p(
        'Kira hukuku, kiraya veren ile kiracı arasındaki konut, çatılı iş yeri ve diğer kira ilişkilerini, tarafların karşılıklı hak ve yükümlülüklerini, kira bedelinin belirlenmesini ve sözleşmenin sona erme koşullarını 6098 sayılı Türk Borçlar Kanunu çerçevesinde düzenleyen özel hukuk dalıdır.',
      ),
      p(
        'Kira ilişkilerinde yasal bildirim süreleri, ihtar usulleri ve dava açmadan önce arabulucuya başvurma zorunluluğu büyük önem taşır; sürelerin kaçırılması çoğu zaman hak kaybına yol açar.',
      ),
      h('h2', SERVICES),
      ul([
        'Konut ve çatılı iş yeri kira sözleşmelerinin hazırlanması ve incelenmesi',
        'Kira uyuşmazlıklarında zorunlu arabuluculuk süreçlerinin yürütülmesi',
        'Kira bedelinin tespiti davaları (beş yıl kuralı ve emsal kira değerlendirmesi)',
        'Kira bedelinin uyarlanması davaları',
        'İhtiyaç (gereksinim) nedeniyle tahliye davaları',
        'Yeni malikin gereksinimi nedeniyle tahliye davaları',
        'Yazılı tahliye taahhüdüne dayalı icra takibi ve tahliye davaları',
        'Kira bedelinin ödenmemesi ve iki haklı ihtar nedeniyle tahliye süreçleri',
        'On yıllık uzama süresi sonunda tahliye davaları',
        'Yeniden inşa ve imar nedeniyle tahliye davaları',
        'Depozito (güvence bedeli) iadesi ve kiralanandaki hasar uyuşmazlıkları',
        'Kira alacağı icra takipleri ve yeniden kiralama yasağına aykırılıktan doğan tazminat davaları',
      ]),
    ),
  },
  {
    title: 'Bilişim Hukuku ve KVKK',
    icon: 'laptop',
    summary: 'İnternette hakaret ve dolandırıcılık, içerik kaldırma ve erişim engeli, şirketler için KVKK ve VERBİS uyumu, veri ihlali bildirimi ve e-ticaret mevzuatı.',
    content: doc(
      p(
        'Bilişim hukuku, dijital ortamda kurulan hukuki ilişkileri, internet üzerinden işlenen suçları, elektronik ticareti ve dijital ortamda kişilik haklarının korunmasını ele alan hukuk dalıdır.',
      ),
      p(
        'Kişisel verilerin korunması hukuku ise 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, kişisel verilerin işlenmesinde temel hak ve özgürlüklerin korunmasını ve verileri işleyen kişi ve kurumların yükümlülüklerini düzenler.',
      ),
      h('h2', SERVICES),
      ul([
        'İnternet ve sosyal medya üzerinden işlenen hakaret, tehdit, şantaj ve bilişim dolandırıcılığı suçlarında şikâyet ve dava takibi',
        'İnternet siteleri ve arama motorlarından içerik kaldırma, erişimin engellenmesi ve unutulma hakkı başvuruları',
        'Dijital delillerin (noter e-Tespit, log kayıtları vb.) hukuka uygun biçimde tespit edilmesi',
        'Şirketler ve işletmeler için KVKK uyum süreçleri',
        'Kişisel veri işleme envanteri, aydınlatma metinleri, açık rıza metinleri ve saklama-imha politikalarının hazırlanması',
        'VERBİS kaydı ve güncellemesine ilişkin danışmanlık',
        'Veri ihlali hâlinde Kişisel Verileri Koruma Kurulu’na bildirim süreçleri',
        'Kişisel Verileri Koruma Kurulu idari para cezalarına karşı itiraz ve iptal davaları',
        'E-ticaret siteleri için mesafeli satış, ön bilgilendirme, çerez politikası, ETBİS ve İYS uyumu',
        'Yazılım, SaaS ve alan adı (domain) sözleşmeleri ile bunlardan doğan uyuşmazlıklar',
      ]),
    ),
  },
  {
    title: 'Fikri ve Sınai Mülkiyet Hukuku',
    icon: 'lightbulb',
    summary: 'Marka, patent ve tasarım tescili, TÜRKPATENT itirazları, taklit ürünlere karşı tedbir ve tazminat davaları, telif hakları ile lisans ve devir sözleşmeleri.',
    content: doc(
      p(
        'Fikri ve sınai mülkiyet hukuku; yaratıcı emek sonucu ortaya çıkan eserler (telif hakları) ile ticari hayatta kullanılan marka, patent, faydalı model, tasarım ve coğrafi işaretler üzerindeki hakların tescilini, korunmasını ve ihlal hâlindeki yaptırımları düzenleyen hukuk dalıdır.',
      ),
      p(
        '6769 sayılı Sınai Mülkiyet Kanunu ile 5846 sayılı Fikir ve Sanat Eserleri Kanunu bu alanın temel mevzuatını oluşturur.',
      ),
      h('h2', SERVICES),
      ul([
        'Marka, patent, faydalı model ve tasarım tescil süreçlerine ilişkin danışmanlık',
        'Resmî Marka Bülteni yayınlarına itiraz ve Yeniden İnceleme ve Değerlendirme Kurulu (YİDK) başvuruları',
        'YİDK kararlarının iptali davaları',
        'Marka, patent ve tasarım hükümsüzlük davaları',
        'Marka, patent ve tasarım hakkına tecavüzün tespiti, önlenmesi ve durdurulması davaları',
        'Taklit ürünlere karşı delil tespiti, ihtiyati tedbir ve el koyma işlemleri',
        'Fikri ve sınai hak ihlallerinden doğan maddi, manevi ve itibar tazminatı davaları',
        'Marka hakkına tecavüz suçlarında şikâyet ve dava takibi',
        'Yazılım, fotoğraf, video, müzik ve metin eserlerine ilişkin telif hakkı davaları',
        'Marka ve patent lisans, devir ve gizlilik sözleşmelerinin hazırlanması',
      ]),
    ),
  },
  {
    title: 'Sağlık ve Tıp Hukuku',
    icon: 'health',
    summary: 'Tıbbi uygulama hatası (malpraktis), aydınlatılmış onam, estetik ve diş tedavisi uyuşmazlıklarında tazminat davaları ile sağlık kuruluşlarına hukuki destek.',
    content: doc(
      p(
        'Sağlık ve tıp hukuku; hasta, hekim ve özel ya da kamu sağlık kuruluşları arasındaki hukuki ilişkileri, hasta haklarını, tıbbi müdahalelerin hukuka uygunluk şartlarını ve tıbbi uygulama hatalarından (malpraktis) doğan hukuki, idari ve cezai sorumlulukları inceleyen hukuk dalıdır.',
      ),
      h('h2', SERVICES),
      ul([
        'Özel hastane ve hekimlerin tıbbi uygulama hatalarından doğan maddi ve manevi tazminat davaları',
        'Devlet ve üniversite hastanelerindeki hizmet kusuruna dayalı idari başvuru ve tam yargı davaları',
        'Estetik cerrahi ve diş hekimliği uygulamalarından kaynaklanan uyuşmazlıklar',
        'Aydınlatılmış onam yükümlülüğünün ihlalinden doğan hukuki süreçler',
        'Tıbbi müdahale kaynaklı taksirle yaralama veya ölüme sebebiyet verme soruşturma ve davaları',
        'Mesleki sorumluluk sigortası ve rücu uyuşmazlıkları',
        'Sağlık kuruluşları için onam formları, sağlık verilerine ilişkin KVKK metinleri ve sözleşmelerin hazırlanması',
        'Sağlık çalışanları ve kuruluşları hakkında yürütülen idari ve disiplin süreçlerinde hukuki destek',
      ]),
    ),
  },
  {
    title: 'Bankacılık ve Finans Hukuku',
    icon: 'card',
    summary: 'Mobil bankacılık dolandırıcılığı ve izinsiz işlemler, kredi ve kefalet sözleşmeleri, ipoteğin kaldırılması, hesap kat ihtarı ile leasing ve faktoring uyuşmazlıkları.',
    content: doc(
      p(
        'Bankacılık ve finans hukuku; bankalar, finansal kuruluşlar, ödeme ve elektronik para kuruluşları ile bunların bireysel ve ticari müşterileri arasındaki kredi, mevduat, teminat, kart ve dijital bankacılık ilişkilerini düzenleyen hukuk dalıdır.',
      ),
      p(
        'Dijital bankacılık güvenliği, izinsiz hesap işlemleri ve ticari kredi teminatları bu alandaki uyuşmazlıkların merkezinde yer alır.',
      ),
      h('h2', SERVICES),
      ul([
        'İnternet ve mobil bankacılık dolandırıcılığı, hesaptan izinsiz para çekilmesi veya kredi kullandırılması davaları',
        'Kredi kartı ve banka hesabındaki izinsiz harcamalara itiraz ve tazminat süreçleri',
        'Kredi sözleşmelerinin, genel işlem koşullarının ve faiz, komisyon uygulamalarının incelenmesi',
        'Kefalet sözleşmesinin geçerliliği ve eş rızasına ilişkin davalar',
        'İpoteğin kaldırılması (fekki), rehin ve teminat mektubu uyuşmazlıkları',
        'Hesap kat ihtarına itiraz ve borç yapılandırma görüşmeleri',
        'Faktoring, finansal kiralama (leasing) ve finansman şirketleriyle yaşanan uyuşmazlıklar',
        'Ödeme ve elektronik para kuruluşlarıyla yaşanan hesap blokesi ve transfer uyuşmazlıkları',
      ]),
    ),
  },
]

const EN_SERVICES = 'Services in this area'

/** English texts, in the same order as PRACTICE_AREAS. */
export const PRACTICE_AREAS_EN: AreaText[] = [
  {
    title: 'Real Estate Law',
    summary: 'Title deed annulment and registration, partition of co-owned property, unlawful occupation, interference, pre-emption and right of way cases, and real estate contract disputes.',
    content: doc(
      p(
        'Real estate law deals with the rights of the parties, and the limits of those rights, in every kind of transaction involving immovable property. Disputes over houses, land, plots, business premises and construction fall within this area.',
      ),
      p(
        'Disputes arising from leases are covered separately on the Tenancy Law page, and matters of apartment and complex management on the Condominium Law page.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Title deed cancellation and registration cases',
        'Partition of co-owned property and correction of unlawful registration',
        'Actions to prevent interference',
        'Compensation for unlawful occupation',
        'Pre-emption cases',
        'Actions to annul fraudulent transfers',
        'Receivable claims arising from real estate contracts',
        'Protection of possession',
        'Mortgage and pledge cases',
        'Right of way cases',
        'Disputes arising from condominium ownership',
        'Other immovable property disputes',
      ]),
    ),
  },
  {
    title: 'Employment Law',
    summary: 'Reinstatement, severance and notice pay, overtime and other employee claims, and work accident cases; advice and litigation for employees and employers.',
    content: doc(
      p(
        'Employment law governs the relationship between employees and employers, their mutual rights and obligations, and workplace legislation. Individual employment law covers working conditions, wages and bonuses, social rights, compensation on termination, and occupational health and safety.',
      ),
      p(
        'Collective employment law covers situations where an employee or employer acts on behalf of an organisation, such as union activities, collective agreements, strikes and lockouts.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Reinstatement cases',
        'Employee receivables (wages, severance and notice pay, overtime, weekly rest, public holiday and annual leave pay, bad-faith and discrimination compensation)',
        'Disputes arising from main contractor and subcontractor relationships',
        'Compensation for workplace accidents and occupational diseases',
        'Disputes arising from union relations',
        'Other employer–employee disputes',
        'Advice on applying the Labour Law',
        'Support for employers and employees on occupational health and safety',
        'Drafting and reviewing employment contracts and workplace regulations',
      ]),
    ),
  },
  {
    title: 'Family Law',
    summary: 'Uncontested and contested divorce, custody, alimony and matrimonial property cases, and protective orders against domestic violence.',
    content: doc(
      p(
        'Family law is the branch of civil law that deals with family matters, based mainly on the Turkish Civil Code. Engagement, marriage, divorce, matrimonial property regimes, the family home, parentage, adoption, custody and maintenance are its main subjects; the rights of women and children also fall within its scope.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Cases concerning engagement and its termination',
        'Uncontested divorce',
        'Contested divorce',
        'Protection orders against domestic violence',
        'Custody cases',
        'Alimony and maintenance cases',
        'Matrimonial property cases',
        'Cases concerning the family home',
        'Denial and correction of parentage',
        'Paternity cases',
        'Adoption cases',
      ]),
    ),
  },
  {
    title: 'Inheritance Law',
    summary: 'Inheritance certificates, division of estates, annulment of wills, reduction and collusive transfer cases, and renunciation of inheritance.',
    content: doc(
      p(
        'Inheritance law determines to whom, in what shares and how a person’s estate passes on death or a declaration of absence. It sets out the rules of this transfer and clarifies the rights of the heirs.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Certificates of inheritance and cases on inheritance shares',
        'Annulment of wills',
        'Reduction (tenkis) claims',
        'Cases concerning sham transfers by the deceased',
        'Determination of the estate',
        'Annulment of disinheritance',
        'Partition of the estate',
        'Equalisation of inheritance',
        'Annulment of inheritance contracts',
        'Renunciation of inheritance and annulment of renunciation decisions',
      ]),
    ),
  },
  {
    title: 'Criminal Law',
    summary: 'Legal support to suspects, defendants and victims in investigation and trial: criminal complaints, statements and questioning, defence and representation.',
    content: doc(
      p(
        'Criminal law defines which acts are crimes, the conditions under which they constitute an offence and the sanctions that apply. The procedural rules followed during investigation and prosecution are also part of this area.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Criminal complaints',
        'Representing complainants and intervening parties in criminal cases',
        'Defence and legal assistance for suspects and defendants',
        'Attending police and prosecutor statements and questioning before the criminal judgeship of peace',
        'Proceedings before criminal courts of first instance and high criminal courts',
        'Proceedings before juvenile courts',
        'Proceedings before enforcement criminal courts',
        'Matters relating to the execution of sentences',
        'Criminal record matters',
        'Individual applications to the Constitutional Court',
        'Applications to the European Court of Human Rights',
      ]),
    ),
  },
  {
    title: 'Commercial Law',
    summary: 'Company formation and corporate matters, commercial contracts, collection of cheques and promissory notes, and disputes between shareholders.',
    content: doc(
      p(
        'Commercial law is the branch of private law that governs commercial enterprises, the formation, operation and dissolution of companies, negotiable instruments and insurance relationships. Advice and representation are provided in commercial enterprise, company, negotiable instruments and insurance law.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Filing and pursuing commercial cases',
        'Collecting cheques, promissory notes and bills of exchange through litigation and enforcement',
        'Drafting articles of association',
        'Preparing incorporation documents and official applications',
        'Advice on corporate governance',
        'Representation in company law disputes',
        'Drafting, reviewing and revising commercial contracts',
        'Reviewing board resolutions and general assembly procedures',
        'Data protection (KVKK) advice for companies',
        'Advice on capital increases and reductions',
        'Withdrawal and exclusion of shareholders',
        'Mergers, demergers and acquisitions',
        'Liquidation of companies',
        'Unfair competition cases',
      ]),
    ),
  },
  {
    title: 'Enforcement & Bankruptcy',
    summary: 'Starting and conducting enforcement proceedings, objections to debts, actions to set aside objections, negative declaratory and restitution actions.',
    content: doc(
      p(
        'Enforcement and bankruptcy law governs the relationship between a creditor and a debtor who does not pay, and how a receivable is collected with the authority of the state. How and by which procedure proceedings are pursued matters as much as starting them.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Managing enforcement files',
        'Objections to enforcement proceedings and to the debt',
        'Actions to annul objections',
        'Actions to set aside objections',
        'Third-party ownership claims',
        'Precautionary attachment and objections to it',
        'Actions for release from debt',
        'Negative declaratory actions',
        'Restitution actions',
        'Bankruptcy and concordat proceedings',
      ]),
    ),
  },
  {
    title: 'Consumer Law',
    summary: 'Defective goods and services, credit, subscription and distance sales disputes; applications to consumer arbitration committees and consumer court cases.',
    content: doc(
      p(
        'Consumer law aims to protect consumers’ health, safety and economic interests, to remedy their losses and to raise awareness, and is shaped around consumer rights. It sets out the scope of these rights and how they are protected.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Applications to consumer arbitration committees',
        'Filing cases before consumer courts',
        'Challenging arbitration committee decisions',
        'Applications to the Competition Authority and the Advertising Board',
        'Disputes over defective goods and services',
        'Timeshare contract disputes',
        'Housing finance and consumer loan disputes',
        'Disputes over goods under warranty',
        'Distance and instalment sales disputes',
        'Credit card and subscription contract disputes',
        'Package tour and holiday contract disputes',
      ]),
    ),
  },
  {
    title: 'Insurance Law',
    summary: 'Compensation for traffic accidents, motor, life and personal accident insurance claims, disaster-related insurance claims and insurers’ recourse actions.',
    content: doc(
      p(
        'Insurance law governs the obligations of the parties to an insurance relationship and the remedies available when disputes arise. It has two main branches: private insurance, which protects individual interests against various risks, and social insurance established by law.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Insurance receivables and compensation claims',
        'Life and disability insurance cases',
        'Compensation claims arising from traffic accidents',
        'Personal accident insurance cases',
        'Motor, aviation and marine insurance disputes',
        'Pecuniary and non-pecuniary damages under accident insurance',
        'Insurance claims arising from floods, fires, earthquakes and other disasters',
        'Drafting, terminating and withdrawing from insurance contracts',
        'Advice on the compliance of policies with legislation',
        'Disputes over breaches of contractual obligations',
        'Recourse actions by insurance companies',
      ]),
    ),
  },
  {
    title: 'Contract & Obligations Law',
    summary: 'Drafting and reviewing contracts, and pursuing claims arising from breach of contract, tort and unjust enrichment, including damages for loss and distress.',
    content: doc(
      p(
        'Contract and obligations law governs the freedom to contract and its limits, sets out the parties’ obligations and the remedies available when a contract is breached.',
      ),
      p(
        'The formation, validity, termination and annulment of contracts, and the rights and damages that can be claimed when obligations are not performed, all fall within this area.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Drafting, reviewing and revising contracts',
        'Pecuniary and non-pecuniary damages arising from torts',
        'Unjust enrichment claims',
        'Litigation of contractual disputes',
      ]),
      h('h3', 'Main contracts drafted and reviewed'),
      ul([
        'Sale, commercial sale and vehicle sale contracts',
        'Promises to sell real estate',
        'Lease, work and service contracts',
        'Agency, commission and mandate contracts',
        'Franchise, distribution and sales representation contracts',
        'Carriage and insurance contracts',
        'Credit, loan and factoring contracts',
        'Surety, guarantee, pledge and mortgage contracts',
        'Donation and life-long care contracts',
        'Exchange, pre-emption and repurchase contracts',
        'Simple partnership agreements',
        'Confidentiality agreements',
        'Estate division, prenuptial and adoption agreements',
      ]),
    ),
  },
  {
    title: 'Administrative Law',
    summary: 'Annulment and full-remedy actions against administrative acts, expropriation and de facto seizure, urban renewal, municipal fines and public procurement.',
    content: doc(
      p(
        'Administrative law balances the rights and freedoms of individuals against the powers and privileges of public authorities, and is grounded in the Constitution. By subjecting the organisation and activities of the administration to rules, it safeguards individual rights.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Annulment actions',
        'Full remedy (compensation) actions',
        'Disputes arising from administrative contracts',
        'Expropriation and de facto expropriation cases',
        'Compensation for unlawful occupation against the administration',
        'Cases against urban transformation decisions',
        'Annulment of municipal fines',
        'Annulment of regulatory acts',
        'Public procurement cases',
      ]),
    ),
  },
  {
    title: 'Tax Law',
    summary: 'Challenging tax assessments and penalties, settlement negotiations, applications to the tax office, customs duty disputes and tax-related attachments.',
    content: doc(
      p(
        'Tax law governs the tax relationship between the state and citizens: the nature of tax obligations, collection procedures, tax offences and the resolution of tax disputes through administrative and judicial channels.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Drafting petitions and conducting tax litigation',
        'Administrative applications against tax penalties',
        'Resolving tax disputes through settlement',
        'Annulment of tax and penalty notices',
        'Cases concerning tax offences and penalties',
        'Customs duties and related penalties',
        'Following attachments for tax receivables',
      ]),
    ),
  },
  {
    title: 'Social Security Law',
    summary: 'Service determination, old-age pensions and retirement, foreign service credit, unemployment and health insurance; SGK applications and court cases.',
    content: doc(
      p(
        'Social security law covers the rules that aim to offset the effects of social risks such as illness, workplace accidents, occupational disease, disability, maternity, unemployment, old age and death.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Administrative applications to the Social Security Institution',
        'Service determination cases',
        'Old-age insurance and pension calculation cases',
        'Purchase of foreign service periods',
        'Additional service credit cases',
        'Sickness and maternity insurance cases',
        'Survivors’ insurance cases',
        'Unemployment insurance cases',
        'General health insurance cases',
        'Private pension disputes',
      ]),
    ),
  },
  {
    title: 'Foreigners & Citizenship Law',
    summary: 'Citizenship, work and residence permit applications, recognition and enforcement of foreign judgments, and property and company matters for foreigners.',
    content: doc(
      p(
        'Private international law deals with the law applicable to private relationships with a foreign element, the jurisdiction of Turkish courts, and the recognition and enforcement of foreign judgments.',
      ),
      p(
        'Its sub-branch, the law of foreigners, covers the legal status of foreigners in Turkey, including citizenship, work and residence permits, visas, marriage and divorce, and the acquisition of property.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Citizenship applications',
        'Work and residence permit applications',
        'Annulment actions against refused citizenship applications',
        'Litigation and enforcement involving foreign individuals and companies',
        'Purchase, sale and lease of property in Turkey by foreigners',
        'Advice to foreigners on Turkish inheritance law',
        'Recognition and enforcement of foreign divorce judgments',
        'Recognition and enforcement of foreign court and arbitral awards',
        'Interpreting international contracts',
        'Company formation in Turkey by foreigners',
        'Drafting contracts involving foreigners and resolving related disputes',
      ]),
    ),
  },
  {
    title: 'Law of Persons',
    summary: 'Correction of name and age in civil registers, compensation for violations of personality rights, the right to be forgotten, guardianship and absence.',
    content: doc(
      p(
        'The law of persons is the branch of civil law that governs legal capacity, personal status, kinship, domicile, and the beginning, end and protection of personality. Equality, freedom, respect for the person and protection of personality are its core principles.',
      ),
      p(
        'Legal capacity, the protection and change of names, absence, the civil registry, and legal entities such as associations and foundations are also within its scope.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Name, surname and age correction cases',
        'Preventing unauthorised use of a name',
        'Right to be forgotten requests',
        'Establishing, preventing and stopping infringements of personality rights',
        'Damages for infringement of personality rights',
        'Cases concerning legal capacity',
        'Declaration of absence',
        'Appointment of guardians',
        'Gender reassignment cases',
        'Formation, operation and dissolution of legal entities',
        'Formation and operation of associations and foundations',
      ]),
    ),
  },
  {
    title: 'Condominium Law',
    summary: 'Maintenance fee and shared cost claims, annulment of owners’ assembly resolutions, manager and management plan disputes, and flat-for-land construction.',
    content: doc(
      p(
        'Condominium ownership is the right of ownership established over the independently usable units of a completed building, such as flats, offices, shops and storage rooms. As a sub-branch of property law, condominium law covers this ownership, easements, other real rights and annotations.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Establishment and transfer of condominium ownership',
        'Correction of land shares',
        'Title deed cancellation and registration',
        'Court intervention against use contrary to a unit’s purpose',
        'Litigation and enforcement against owners who do not pay maintenance fees',
        'Compensation for damage',
        'Preventing interference with units and common areas',
        'Amending the management plan',
        'Annulment of owners’ assembly resolutions',
        'Appointment and replacement of managers by court order',
        'Annulment of operating budgets',
        'Claims arising from managers’ liability and duty to account',
        'Termination or extension of construction servitude',
        'Advice to apartment buildings, residential complexes and management companies',
        'Following every step from a flat-for-land construction contract to condominium registration',
      ]),
    ),
  },
  {
    title: 'Tenancy Law',
    summary: 'Rent determination and adjustment, eviction undertakings, eviction for need or after the ten-year extension, rent arrears and deposit disputes, for landlords and tenants.',
    content: doc(
      p(
        'Tenancy law governs residential, roofed business premises and other leases between landlords and tenants: the parties’ mutual rights and obligations, how the rent is set and when the lease comes to an end, within the framework of the Turkish Code of Obligations No. 6098.',
      ),
      p(
        'Statutory notice periods, the formalities of written warnings and the obligation to apply to a mediator before filing a case are of great importance in tenancy matters; missing a deadline often means losing a right.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Drafting and reviewing residential and business premises leases',
        'Mandatory mediation in tenancy disputes',
        'Rent determination cases (the five-year rule and comparable rents)',
        'Rent adjustment cases',
        'Eviction for the landlord’s need',
        'Eviction for the need of a new owner',
        'Enforcement proceedings and eviction cases based on a written eviction undertaking',
        'Eviction for unpaid rent and for two justified written warnings',
        'Eviction at the end of the ten-year extension period',
        'Eviction for reconstruction and renovation',
        'Return of the deposit and disputes over damage to the property',
        'Enforcement of rent arrears and compensation for breach of the re-letting ban',
      ]),
    ),
  },
  {
    title: 'IT Law & Data Protection',
    summary: 'Online insults and fraud, content removal and access blocking, KVKK and VERBIS compliance for companies, data breach notifications and e-commerce rules.',
    content: doc(
      p(
        'IT law deals with legal relationships formed online, offences committed over the internet, electronic commerce and the protection of personality rights in the digital environment.',
      ),
      p(
        'Data protection law, under the Personal Data Protection Law No. 6698 (KVKK), protects fundamental rights and freedoms in the processing of personal data and sets out the obligations of those who process it.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Criminal complaints and proceedings for insults, threats, blackmail and computer fraud committed online and on social media',
        'Content removal, access blocking and right-to-be-forgotten requests for websites and search engines',
        'Lawful preservation of digital evidence (notarial e-Tespit, log records, etc.)',
        'KVKK compliance for companies and businesses',
        'Personal data inventories, privacy notices, explicit consent texts and retention and destruction policies',
        'Advice on VERBIS registration and updates',
        'Notifying the Personal Data Protection Board after a data breach',
        'Objections and annulment actions against administrative fines of the Personal Data Protection Board',
        'Distance sales, pre-contract information, cookie policy, ETBİS and İYS compliance for e-commerce sites',
        'Software, SaaS and domain name contracts and disputes arising from them',
      ]),
    ),
  },
  {
    title: 'Intellectual Property Law',
    summary: 'Trademark, patent and design registration, oppositions before TÜRKPATENT, injunctions and damages against counterfeits, copyright, and licence and assignment agreements.',
    content: doc(
      p(
        'Intellectual and industrial property law governs the registration and protection of, and remedies for infringement of, rights in creative works (copyright) and in the trademarks, patents, utility models, designs and geographical indications used in commercial life.',
      ),
      p(
        'The Industrial Property Code No. 6769 and the Law on Intellectual and Artistic Works No. 5846 are the main legislation in this area.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Advice on trademark, patent, utility model and design registration',
        'Oppositions to publications in the Official Trademark Bulletin and appeals to the Re-examination and Evaluation Board (YİDK)',
        'Actions to annul YİDK decisions',
        'Invalidation actions for trademarks, patents and designs',
        'Actions to establish, prevent and stop infringement of trademark, patent and design rights',
        'Evidence preservation, interim injunctions and seizure against counterfeit goods',
        'Claims for material, moral and reputational damages arising from infringement',
        'Criminal complaints and proceedings for trademark infringement offences',
        'Copyright cases concerning software, photographs, videos, music and texts',
        'Drafting trademark and patent licence, assignment and confidentiality agreements',
      ]),
    ),
  },
  {
    title: 'Health & Medical Law',
    summary: 'Compensation claims for medical malpractice, informed consent, cosmetic surgery and dental treatment disputes, and legal support for healthcare institutions.',
    content: doc(
      p(
        'Health and medical law examines the legal relationships between patients, doctors and private or public healthcare institutions, patient rights, the conditions under which medical interventions are lawful, and the civil, administrative and criminal liability arising from medical malpractice.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Claims for material and moral damages arising from malpractice in private hospitals and by doctors',
        'Administrative applications and full remedy actions for service fault in state and university hospitals',
        'Disputes arising from cosmetic surgery and dental treatment',
        'Proceedings arising from breach of the duty to obtain informed consent',
        'Investigations and trials for negligent injury or death caused by medical intervention',
        'Professional liability insurance and recourse disputes',
        'Consent forms, health data privacy texts and contracts for healthcare institutions',
        'Legal support in administrative and disciplinary proceedings against healthcare workers and institutions',
      ]),
    ),
  },
  {
    title: 'Banking & Finance Law',
    summary: 'Mobile banking fraud and unauthorised transactions, loan and guarantee agreements, release of mortgages, loan acceleration notices, and leasing and factoring disputes.',
    content: doc(
      p(
        'Banking and finance law governs the loan, deposit, security, card and digital banking relationships between banks, financial institutions, payment and electronic money institutions and their individual and commercial customers.',
      ),
      p(
        'Digital banking security, unauthorised account transactions and collateral for commercial loans are at the centre of disputes in this area.',
      ),
      h('h2', EN_SERVICES),
      ul([
        'Internet and mobile banking fraud, unauthorised withdrawals and loans taken out in the customer’s name',
        'Disputing unauthorised credit card and bank account transactions, and compensation claims',
        'Reviewing loan agreements, standard terms, interest and fees',
        'Cases on the validity of guarantee agreements and spousal consent',
        'Release of mortgages, pledges and letters of guarantee',
        'Objections to loan acceleration notices and debt restructuring negotiations',
        'Disputes with factoring, financial leasing and financing companies',
        'Account freezes and transfer disputes with payment and electronic money institutions',
      ]),
    ),
  },
]
