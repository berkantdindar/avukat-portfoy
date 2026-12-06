/**
 * Practice-area questions, from the FAQ report of December 2026 (five per area, eight for tenancy),
 * checked against current legislation. Within an area the questions on mandatory mediation and
 * deadlines come first. Fixed money limits are avoided because they change every year.
 * `area` is the Turkish practice-area title (src/content/practiceAreas.ts).
 * Used by the seed and by the FAQ update script so both stay in step.
 */
type AreaFaq = { area: string; question: string; questionEn: string; answer: string; answerEn: string }

const GAYRIMENKUL = 'Gayrimenkul Hukuku'
const IS = 'İş Hukuku'
const AILE = 'Aile Hukuku'
const MIRAS = 'Miras Hukuku'
const CEZA = 'Ceza Hukuku'
const TICARET = 'Ticaret Hukuku'
const ICRA = 'İcra ve İflas Hukuku'
const TUKETICI = 'Tüketici Hukuku'
const SIGORTA = 'Sigorta Hukuku'
const BORCLAR = 'Sözleşmeler ve Borçlar Hukuku'
const IDARE = 'İdare Hukuku'
const VERGI = 'Vergi Hukuku'
const SGK = 'Sosyal Güvenlik Hukuku'
const YABANCILAR = 'Yabancılar ve Vatandaşlık Hukuku'
const KISILER = 'Kişiler Hukuku'
const KAT = 'Kat Mülkiyeti Hukuku'
const KIRA = 'Kira Hukuku'
const BILISIM = 'Bilişim Hukuku ve KVKK'
const FIKRI = 'Fikri ve Sınai Mülkiyet Hukuku'
const SAGLIK = 'Sağlık ve Tıp Hukuku'
const BANKA = 'Bankacılık ve Finans Hukuku'

export const AREA_FAQS: AreaFaq[] = [
  // ---------------------------------------------------------------- Gayrimenkul Hukuku
  {
    area: GAYRIMENKUL,
    question: 'Ortaklığın giderilmesi (izale-i şuyu) ve komşuluk hukukundan doğan davalarda arabuluculuk zorunlu mudur?',
    questionEn: 'Is mediation mandatory in partition cases and neighbour disputes?',
    answer: 'Evet. 6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu’nun 18/B maddesi uyarınca taşınmazların paylaştırılması ve ortaklığın giderilmesi (izale-i şuyu) davalarında ve komşu hakkından doğan uyuşmazlıklarda, dava açılmadan önce arabulucuya başvurulması zorunlu dava şartıdır. Arabuluculuk aşaması tamamlanmadan açılan davalar usulden reddedilir. Kira ilişkisinden doğan uyuşmazlıklar da bu kapsamdadır; ayrıntıları Kira Hukuku sayfasında bulabilirsiniz.',
    answerEn: 'Yes. Under Article 18/B of the Law on Mediation in Civil Disputes No. 6325, applying to a mediator before filing the case is a mandatory precondition in actions for the division and partition of immovable property and in disputes arising from neighbour rights. Cases filed before mediation is completed are dismissed on procedural grounds. Disputes arising from leases are also covered; see the Tenancy Law page for details.',
  },
  {
    area: GAYRIMENKUL,
    question: 'Tapu iptali ve tescil davası hangi durumlarda açılabilir?',
    questionEn: 'When can an action for cancellation of title and registration be filed?',
    answer: 'Tapu kaydının hukuka aykırı veya yolsuz olarak oluşturulduğu durumlarda gerçek hak sahibi tapu iptali ve tescil davası açabilir. Muris muvazaası (mirastan mal kaçırma), hukuki ehliyetsizlik, vekâlet görevinin kötüye kullanılması, sahte belgeyle devir, kadastro hataları veya ölünceye kadar bakma sözleşmesine aykırılık en sık karşılaşılan sebepler arasındadır.',
    answerEn: 'Where a title entry was created unlawfully or without a valid legal basis, the true owner can file an action for cancellation of title and registration. The most common grounds include sham transfers made to deprive heirs, lack of legal capacity, abuse of a power of attorney, transfers based on forged documents, cadastral errors and breach of a life-long care contract.',
  },
  {
    area: GAYRIMENKUL,
    question: 'Tasarrufun iptali, geçit hakkı ve ipotek davaları hangi durumlarda açılır?',
    questionEn: 'When are actions to annul fraudulent transfers, right of way and mortgage actions filed?',
    answer: 'Borçlunun alacaklılardan mal kaçırmak amacıyla taşınmazını devretmesi hâlinde alacaklı tasarrufun iptali davası açabilir. Genel yola bağlantısı bulunmayan taşınmazlar için komşu parsel üzerinden bedeli karşılığında geçit hakkı kurulması istenebilir. Borç ödendiği hâlde tapudan kaldırılmayan ipotekler için ise ipoteğin kaldırılması (fekki) davası açılır.',
    answerEn: 'If a debtor transfers property to put it out of creditors’ reach, the creditor can file an action to annul the transfer. For land with no access to a public road, a right of way over a neighbouring plot can be requested in return for compensation. Where a mortgage is not removed from the land registry even though the debt has been paid, an action for release of the mortgage is filed.',
  },
  {
    area: GAYRIMENKUL,
    question: 'Müdahalenin men’i ve ecrimisil (haksız işgal tazminatı) davası birlikte açılabilir mi?',
    questionEn: 'Can an action to prevent interference and a claim for unlawful occupation be filed together?',
    answer: 'Evet. Taşınmazına haklı bir sebep olmaksızın el atılan malik, hem haksız kullanımın sona erdirilmesi için müdahalenin men’i (el atmanın önlenmesi) hem de geçmiş döneme ilişkin kullanım bedeli için ecrimisil talep edebilir. Ecrimisilde geriye dönük en fazla beş yıllık dönem istenebilir; paydaşlar arasındaki taleplerde kural olarak önceden kullanım uyarısı (intifadan men) yapılmış olması aranır ve bu şart somut olaya göre değerlendirilir.',
    answerEn: 'Yes. An owner whose property is occupied without a valid reason can claim both an order ending the unlawful use and compensation for past use. Compensation can be claimed for at most the previous five years; between co-owners, a prior warning to stop using the property is generally required, and this condition is assessed case by case.',
  },
  {
    area: GAYRIMENKUL,
    question: 'Hisseli taşınmazlarda şufa (önalım) hakkı nasıl ve ne kadar sürede kullanılır?',
    questionEn: 'How and within what period is the right of pre-emption exercised for co-owned property?',
    answer: 'Paylı mülkiyette bir paydaşın hissesini üçüncü bir kişiye satması hâlinde, diğer paydaşlar yasal önalım (şufa) hakkını kullanarak bu payın kendi adlarına tescilini dava yoluyla isteyebilir. Bu hak, satışın alıcı veya satıcı tarafından noter aracılığıyla bildirilmesinden itibaren üç ay ve her hâlde satışın üzerinden iki yıl geçmekle düşer.',
    answerEn: 'When a co-owner sells their share to a third party, the other co-owners can exercise the statutory right of pre-emption and ask the court to register that share in their name. The right lapses three months after the sale is notified through a notary by the buyer or the seller, and in any event two years after the sale.',
  },

  // ---------------------------------------------------------------- İş Hukuku
  {
    area: IS,
    question: 'İşçi alacakları ve işe iade davalarında dava açmadan önce arabulucuya başvurmak zorunlu mudur?',
    questionEn: 'Is it mandatory to apply to a mediator before filing employee receivable or reinstatement cases?',
    answer: 'Evet. 7036 sayılı İş Mahkemeleri Kanunu uyarınca kanuna, bireysel veya toplu iş sözleşmesine dayanan işçi ve işveren alacakları, tazminat talepleri ve işe iade davalarında dava açılmadan önce arabulucuya başvurulması zorunlu dava şartıdır. İş kazası veya meslek hastalığından kaynaklanan maddi ve manevi tazminat davaları ile bunlarla ilgili tespit, itiraz ve rücu davaları bu zorunluluğun dışındadır.',
    answerEn: 'Yes. Under the Labour Courts Law No. 7036, applying to a mediator is a mandatory precondition for employee and employer receivables and compensation claims based on the law or on an individual or collective agreement, and for reinstatement cases. Claims for material and moral damages arising from work accidents or occupational diseases, and related determination, objection and recourse cases, are exempt.',
  },
  {
    area: IS,
    question: 'İşe iade davası açmanın şartları ve başvuru süresi nedir?',
    questionEn: 'What are the conditions and deadline for a reinstatement claim?',
    answer: 'İşe iade talebinde bulunabilmek için işyerinde en az 30 işçi çalışması, işçinin en az altı aylık kıdeme sahip olması, belirsiz süreli iş sözleşmesiyle çalışması ve feshin geçerli bir sebebe dayanmaması gerekir. İş sözleşmesi feshedilen işçi, fesih bildiriminin tebliğinden itibaren bir ay içinde arabulucuya başvurmalıdır; anlaşma sağlanamazsa son tutanağın düzenlendiği tarihten itibaren iki hafta içinde iş mahkemesinde dava açılabilir.',
    answerEn: 'To seek reinstatement, at least 30 employees must work at the workplace, the employee must have at least six months’ seniority and an indefinite-term contract, and the dismissal must lack a valid reason. The employee must apply to a mediator within one month of being notified of the dismissal; if no agreement is reached, a case can be filed at the labour court within two weeks of the final mediation report.',
  },
  {
    area: IS,
    question: 'Kendi isteğiyle işten ayrılan işçi kıdem tazminatı alabilir mi?',
    questionEn: 'Can an employee who resigns receive severance pay?',
    answer: 'Kural olarak haklı bir sebep olmaksızın istifa eden işçi kıdem tazminatına hak kazanamaz. Ancak ücretlerin veya fazla mesai alacaklarının ödenmemesi, SGK primlerinin eksik yatırılması, işyerinde sağlık, güvenlik veya ahlak kurallarına aykırılık gibi İş Kanunu’nun 24. maddesindeki haklı fesih sebepleriyle; ayrıca emeklilik, askerlik veya kadın işçinin evlendikten sonraki bir yıl içinde ayrılması gibi yasal hâllerde kıdem tazminatı hakkı doğabilir.',
    answerEn: 'As a rule, an employee who resigns without just cause is not entitled to severance pay. However, the right can arise where the employee terminates for one of the just causes in Article 24 of the Labour Law, such as unpaid wages or overtime, underpaid social security premiums or breaches of health, safety or moral rules at work, and in statutory cases such as retirement, military service or a female employee leaving within one year of marriage.',
  },
  {
    area: IS,
    question: 'İş kazası veya meslek hastalığı durumunda hangi tazminatlar talep edilebilir?',
    questionEn: 'Which compensation can be claimed after a work accident or occupational disease?',
    answer: 'İş kazası veya meslek hastalığı sonucu çalışma gücünü kaybeden işçi, işverenin ve varsa asıl işverenin (alt işveren ilişkisinde birlikte sorumluluk kapsamında) kusuru oranında sürekli veya geçici iş göremezlik tazminatı, tedavi giderleri ve manevi tazminat isteyebilir. Ölümle sonuçlanan iş kazalarında ise ölenin desteğinden yoksun kalan yakınları destekten yoksun kalma tazminatı ve manevi tazminat davası açabilir.',
    answerEn: 'An employee who loses working capacity because of a work accident or occupational disease can claim permanent or temporary incapacity compensation, medical expenses and moral damages in proportion to the fault of the employer and, where relevant, the main employer (who is jointly liable in subcontracting). In fatal accidents, relatives who lost the deceased’s support can claim loss-of-support and moral damages.',
  },
  {
    area: IS,
    question: 'İşverenler olası iş hukuku uyuşmazlıklarını önlemek için hangi adımları atmalıdır?',
    questionEn: 'What steps should employers take to prevent employment disputes?',
    answer: 'İş sözleşmelerinin, işyeri yönetmeliklerinin, görev tanımlarının, puantaj ve yıllık izin kayıtlarının İş Kanunu ve Yargıtay içtihatlarına uygun hazırlanması, fesih süreçlerinde yazılı savunma ve tutanak usulüne uyulması ve iş sağlığı ve güvenliği yükümlülüklerinin düzenli denetlenmesi, uyuşmazlık ve yaptırım risklerini önemli ölçüde azaltır.',
    answerEn: 'Drafting employment contracts, workplace rules, job descriptions, attendance and annual leave records in line with the Labour Law and Court of Cassation case law, following the written defence and record-keeping procedure when terminating, and regularly checking health and safety obligations considerably reduce the risk of disputes and sanctions.',
  },

  // ---------------------------------------------------------------- Aile Hukuku
  {
    area: AILE,
    question: 'Anlaşmalı boşanma ile çekişmeli boşanma arasındaki temel farklar nelerdir?',
    questionEn: 'What are the main differences between uncontested and contested divorce?',
    answer: 'Anlaşmalı boşanma için evliliğin en az bir yıl sürmüş olması, eşlerin boşanmanın mali sonuçları (nafaka, tazminat) ve çocukların velayeti konusunda eksiksiz bir protokolde uzlaşması ve duruşmaya bizzat katılarak iradelerini hâkim huzurunda açıklaması gerekir. Evlilik bir yılı doldurmamışsa veya tek bir konuda dahi uzlaşma yoksa dava çekişmeli boşanma olarak görülür; kusur ve deliller mahkemece araştırılır.',
    answerEn: 'An uncontested divorce requires the marriage to have lasted at least one year, the spouses to agree in a complete protocol on the financial consequences (maintenance, compensation) and custody of the children, and both to attend the hearing in person and state their will before the judge. If the marriage is shorter than a year or there is disagreement on even one point, the case proceeds as a contested divorce and the court examines fault and evidence.',
  },
  {
    area: AILE,
    question: 'Boşanma davasında çocuğun velayeti hangi ölçütlere göre belirlenir?',
    questionEn: 'How is custody of a child decided in a divorce case?',
    answer: 'Velayet kararında hâkimin esas aldığı temel ölçüt çocuğun üstün yararıdır. Çocuğun yaşı, eğitim ve sağlık düzeni, ebeveynlerin yaşam koşulları ve bakım kapasitesi ile idrak çağındaki çocuğun görüşü, pedagog veya sosyal çalışmacı raporlarıyla birlikte değerlendirilir. Velayet kararı kesin değildir; koşulların sonradan değişmesi hâlinde velayetin değiştirilmesi davası açılabilir.',
    answerEn: 'The judge’s fundamental criterion in custody decisions is the best interests of the child. The child’s age, schooling and health routine, the parents’ living conditions and ability to care for the child, and the views of a child old enough to form them are assessed together with reports from a pedagogue or social worker. Custody decisions are not final; if circumstances change, an action to change custody can be filed.',
  },
  {
    area: AILE,
    question: 'Boşanma sürecinde hangi nafaka türleri talep edilebilir?',
    questionEn: 'Which types of maintenance can be claimed in a divorce?',
    answer: 'Dava sürerken eşin ve çocukların geçimi için tedbir nafakası; boşanma kesinleştikten sonra velayeti almayan tarafın çocuğun bakım ve eğitim giderlerine katılması için iştirak nafakası; boşanma yüzünden yoksulluğa düşecek ve kusuru daha ağır olmayan eş lehine ise yoksulluk nafakası istenebilir. Ekonomik koşullar değişirse nafakanın artırılması, azaltılması veya kaldırılması davası açılabilir.',
    answerEn: 'Interim maintenance can be claimed for the spouse and children while the case continues; child support, so that the parent without custody contributes to the child’s care and education, after the divorce becomes final; and poverty maintenance for a spouse who would fall into poverty because of the divorce and is not more at fault. If economic circumstances change, an action to increase, reduce or end maintenance can be filed.',
  },
  {
    area: AILE,
    question: 'Mal paylaşımı (mal rejiminin tasfiyesi) davası ne zaman açılır?',
    questionEn: 'When is an action for division of marital property filed?',
    answer: 'Eşler ayrı bir mal rejimi sözleşmesi yapmamışsa evlilik içinde edinilen mallar yasal edinilmiş mallara katılma rejimine tabidir. Mal paylaşımı davası boşanma davasıyla birlikte açılabileceği gibi, boşanma kararının kesinleşmesinden itibaren on yıl içinde ayrı bir dava olarak da açılabilir; ancak mal paylaşımı hakkında karar verilebilmesi için boşanma kararının kesinleşmesi beklenir.',
    answerEn: 'Unless the spouses agreed on a different property regime, assets acquired during the marriage are subject to the statutory regime of participation in acquired property. The claim can be filed together with the divorce case or separately within ten years after the divorce becomes final; in either case, the court waits for the divorce decision to become final before ruling on the division.',
  },
  {
    area: AILE,
    question: 'Aile içi şiddet durumunda koruma kararı nasıl alınır, aile konutu nasıl korunur?',
    questionEn: 'How is a protection order obtained in cases of domestic violence, and how is the family home protected?',
    answer: '6284 sayılı Kanun kapsamında şiddete uğrayan veya uğrama tehlikesi bulunan kişiler, delil veya belge aranmaksızın aile mahkemesine, Cumhuriyet savcılığına, kolluğa veya mülki amirliğe başvurarak uzaklaştırma ve koruma tedbiri isteyebilir. Ayrıca eşlerden biri, diğerinin açık rızası olmadan aile konutunu satamaz veya kira sözleşmesini feshedemez; tapuya aile konutu şerhi konulması ek güvence sağlar.',
    answerEn: 'Under Law No. 6284, anyone who has suffered or is at risk of violence can apply to the family court, the public prosecutor, the police or the local governor for a restraining or protection order, without having to present evidence or documents. In addition, neither spouse can sell the family home or terminate its lease without the other’s express consent; a family home annotation in the land registry provides extra protection.',
  },

  // ---------------------------------------------------------------- Miras Hukuku
  {
    area: MIRAS,
    question: 'Mirasçılık belgesi (veraset ilamı) nereden ve nasıl alınır?',
    questionEn: 'Where and how is a certificate of inheritance obtained?',
    answer: 'Mirasçılardan herhangi biri, diğer mirasçıların onayına gerek olmadan notere veya sulh hukuk mahkemesine başvurarak mirasçılık belgesi alabilir. Ancak mirasçılar arasında yabancı uyruklu kişi bulunması, vasiyetname veya mirasçılıktan çıkarma gibi özel durumlarda belgenin sulh hukuk mahkemesinden istenmesi gerekir.',
    answerEn: 'Any heir can obtain a certificate of inheritance from a notary or the civil court of peace without the other heirs’ consent. However, where there is a foreign national among the heirs, or special circumstances such as a will or disinheritance, the certificate must be requested from the civil court of peace.',
  },
  {
    area: MIRAS,
    question: 'Mirasbırakanın borçlarından sorumlu olmamak için miras nasıl ve ne sürede reddedilir?',
    questionEn: 'How and within what period can an inheritance be renounced to avoid the deceased’s debts?',
    answer: 'Yasal ve atanmış mirasçılar, mirasbırakanın ölümünü veya mirasçı olduklarını öğrendikleri tarihten itibaren üç ay içinde sulh hukuk mahkemesine başvurarak mirası reddedebilir. Ayrıca ölüm tarihinde mirasbırakanın borca batık olduğu açıkça belli veya resmen tespit edilmişse miras hükmen reddedilmiş sayılır; bu durumun tespiti için de dava açılabilir.',
    answerEn: 'Statutory and appointed heirs can renounce the inheritance by applying to the civil court of peace within three months of learning of the death or that they are heirs. In addition, if the deceased was clearly or officially insolvent at the time of death, the inheritance is deemed renounced; an action can be filed to have this established.',
  },
  {
    area: MIRAS,
    question: 'Muris muvazaası (mirastan mal kaçırma) davası nedir ve ne zaman açılır?',
    questionEn: 'What is an action against sham transfers by the deceased, and when can it be filed?',
    answer: 'Mirasbırakanın, gerçekte bağışlamak istediği bir taşınmazı diğer mirasçılardan mal kaçırmak amacıyla tapuda satış veya ölünceye kadar bakma sözleşmesi gibi göstermesi muris muvazaasıdır. Mirasbırakanın ölümünden sonra hakları zedelenen her mirasçı, herhangi bir zamanaşımı veya hak düşürücü süreye bağlı olmaksızın tapu iptali ve tescil davası açabilir.',
    answerEn: 'A sham transfer occurs when the deceased, intending in fact to make a gift, records the transfer of a property as a sale or a life-long care contract in order to deprive the other heirs. After the death, any heir whose rights are harmed can file an action for cancellation of title and registration, which is not subject to any limitation period.',
  },
  {
    area: MIRAS,
    question: 'Saklı pay nedir ve tenkis davası hangi durumlarda açılır?',
    questionEn: 'What is the reserved share, and when can an action for reduction be filed?',
    answer: 'Türk Medeni Kanunu, mirasbırakanın altsoyu (çocukları, torunları), anne ve babası ile sağ kalan eşi için belirli oranlarda saklı pay öngörür. Mirasbırakan vasiyetname veya sağlığında yaptığı bağışlarla bu payları ihlal ederse saklı paylı mirasçılar, ihlali öğrendikleri tarihten itibaren bir yıl ve her hâlde vasiyetnamenin açılmasından veya mirasın açılmasından itibaren on yıl içinde tenkis davası açabilir.',
    answerEn: 'The Turkish Civil Code grants a reserved share in fixed proportions to the deceased’s descendants (children, grandchildren), parents and surviving spouse. If the deceased infringes these shares through a will or lifetime gifts, the heirs concerned can file an action for reduction within one year of learning of the infringement and in any event within ten years of the opening of the will or of the estate.',
  },
  {
    area: MIRAS,
    question: 'Vasiyetnamenin iptali hangi sebeplerle istenebilir?',
    questionEn: 'On what grounds can a will be annulled?',
    answer: 'Vasiyetnamenin yapıldığı tarihte mirasbırakanın fiil ehliyetinin bulunmaması, vasiyetnamenin yanılma, aldatma veya korkutma etkisiyle yapılması, içeriğinin hukuka veya ahlaka aykırı olması ya da kanundaki şekil şartlarına uyulmaması hâllerinde iptal davası açılabilir. Dava, iptal sebebinin ve hak sahibi olunduğunun öğrenilmesinden itibaren bir yıl ve her hâlde vasiyetnamenin açılmasından itibaren iyiniyetli davalılara karşı on, iyiniyetli olmayanlara karşı yirmi yıl içinde açılmalıdır.',
    answerEn: 'An action for annulment can be filed if the deceased lacked capacity when making the will, if the will was made under mistake, fraud or duress, if its content is unlawful or immoral, or if the formal requirements of the law were not met. The action must be filed within one year of learning of the ground for annulment and of one’s entitlement, and in any event within ten years of the opening of the will against defendants in good faith, or twenty years against those in bad faith.',
  },

  // ---------------------------------------------------------------- Ceza Hukuku
  {
    area: CEZA,
    question: 'Kolluk veya savcılık ifadesine çağrıldığımda avukatla katılmam neden önemlidir?',
    questionEn: 'Why is it important to have a lawyer when summoned to give a statement to the police or prosecutor?',
    answer: 'Ceza yargılamasında ilk ifade, soruşturma dosyasının ve ileride açılabilecek davanın temelini oluşturur. Şüpheli veya şikâyetçi olarak ifade vermeden önce dosyanın hukuki niteliğinin değerlendirilmesi, susma ve delil sunma haklarının doğru kullanılması ve ifade tutanağının beyanları eksiksiz yansıtması, sonradan telafisi güç hak kayıplarının önüne geçilmesine yardımcı olur.',
    answerEn: 'In criminal proceedings, the first statement forms the basis of the investigation file and of any case that may follow. Assessing the legal nature of the file before giving a statement as a suspect or complainant, using the rights to remain silent and to submit evidence correctly, and making sure the record reflects what was said help to avoid losses of rights that are hard to remedy later.',
  },
  {
    area: CEZA,
    question: 'Şikâyete bağlı suçlarda başvuru süresi nedir? Şikâyetten sonradan vazgeçilebilir mi?',
    questionEn: 'What is the deadline for complaint-based offences? Can a complaint be withdrawn?',
    answer: 'Soruşturulması şikâyete bağlı suçlarda, fiilin ve failin öğrenildiği tarihten itibaren altı ay içinde şikâyette bulunulmalıdır; bu süre hak düşürücüdür. Şikâyete bağlı suçlarda hüküm kesinleşinceye kadar şikâyetten vazgeçilirse dava düşer. Şikâyete bağlı olmayan suçlarda ise vazgeçme yargılamayı sona erdirmez.',
    answerEn: 'For offences prosecuted only upon complaint, the complaint must be made within six months of learning of the act and the offender; this is a strict time limit. If the complaint is withdrawn before the judgment becomes final, the case is dropped. For offences not dependent on a complaint, withdrawal does not end the proceedings.',
  },
  {
    area: CEZA,
    question: 'Tutuklama veya adli kontrol kararlarına karşı nasıl itiraz edilir?',
    questionEn: 'How can detention or judicial control orders be challenged?',
    answer: 'Sulh ceza hâkimliği veya mahkemece verilen tutuklama, tutukluluğun devamı ya da adli kontrol (yurt dışına çıkış yasağı, imza yükümlülüğü vb.) kararlarına karşı, kararın öğrenildiği tarihten itibaren iki hafta içinde itiraz edilebilir. İtiraz mercii, tutuklama şartlarının ve ölçülülük ilkesinin varlığını yeniden değerlendirir. Tutuklu kişi ayrıca her zaman tahliye talebinde bulunabilir.',
    answerEn: 'Orders for detention, continued detention or judicial control (travel ban, duty to report, etc.) issued by a criminal judgeship of peace or a court can be challenged within two weeks of learning of the decision. The reviewing authority reassesses whether the conditions for detention and the principle of proportionality are met. A detained person can also request release at any time.',
  },
  {
    area: CEZA,
    question: 'Adli sicil (sabıka) kaydı ve arşiv kaydı nasıl silinir?',
    questionEn: 'How are criminal records and archive records deleted?',
    answer: 'Cezanın infaz edilmesi, mahkûmiyetin bütün sonuçlarıyla ortadan kalkması veya kanun değişikliğiyle fiilin suç olmaktan çıkarılması gibi hâllerde adli sicil kaydı silinerek arşiv kaydına alınır. Arşiv kaydı ise suçun niteliğine göre kanunda öngörülen sürelerin dolmasıyla silinir; silinmesi gereken bir kayıt varsa Adli Sicil ve İstatistik Genel Müdürlüğü’ne başvurulabilir.',
    answerEn: 'A criminal record is deleted and moved to the archive when, for example, the sentence has been served, the conviction has ceased to have any effect, or the act is no longer an offence following a change in the law. Archive records are deleted once the periods set by law for the offence concerned have passed; if a record that should have been deleted remains, an application can be made to the General Directorate of Criminal Records and Statistics.',
  },
  {
    area: CEZA,
    question: 'Anayasa Mahkemesi’ne ve Avrupa İnsan Hakları Mahkemesi’ne bireysel başvuru ne zaman yapılabilir?',
    questionEn: 'When can an individual application be made to the Constitutional Court and the European Court of Human Rights?',
    answer: 'Temel hak ve özgürlüklerin kamu gücü tarafından ihlal edildiği iddiasıyla Anayasa Mahkemesi’ne başvurabilmek için önce olağan kanun yollarının (istinaf, temyiz vb.) tüketilmiş olması gerekir. Anayasa Mahkemesi’ne başvuru son kararın öğrenilmesinden itibaren 30 gün, Avrupa İnsan Hakları Mahkemesi’ne başvuru ise Anayasa Mahkemesi dâhil iç hukuk yollarının tüketilmesinden itibaren dört ay içinde yapılmalıdır.',
    answerEn: 'To apply to the Constitutional Court alleging that a public authority violated fundamental rights and freedoms, ordinary legal remedies (appeal, cassation, etc.) must first be exhausted. The application to the Constitutional Court must be made within 30 days of learning of the final decision, and the application to the European Court of Human Rights within four months of exhausting domestic remedies, including the Constitutional Court.',
  },

  // ---------------------------------------------------------------- Ticaret Hukuku
  {
    area: TICARET,
    question: 'Ticari davalarda dava açmadan önce arabulucuya başvurmak zorunlu mudur?',
    questionEn: 'Is it mandatory to apply to a mediator before filing a commercial case?',
    answer: 'Evet. 6102 sayılı Türk Ticaret Kanunu’nun 5/A maddesi uyarınca konusu bir miktar paranın ödenmesi olan alacak ve tazminat talepleri ile ticari nitelikteki itirazın iptali, menfi tespit ve istirdat davalarında dava açılmadan önce arabulucuya başvurulması dava şartıdır. Arabuluculuk süreci tamamlanmadan asliye ticaret mahkemesinde dava açılamaz.',
    answerEn: 'Yes. Under Article 5/A of the Turkish Commercial Code No. 6102, applying to a mediator is a precondition for commercial claims for payment of money or compensation, and for commercial actions to set aside an objection, for a declaration of non-indebtedness and for restitution. A case cannot be filed at the commercial court until mediation is completed.',
  },
  {
    area: TICARET,
    question: 'Karşılıksız çek, bono veya poliçe alacaklarında nasıl bir yol izlenir?',
    questionEn: 'What can be done about bounced cheques, promissory notes or bills of exchange?',
    answer: 'Kanuni şekil şartlarını taşıyan çek, bono ve poliçeler, kambiyo senetlerine özgü haciz yoluyla daha hızlı icra takibine konu edilebilir. Süresi içinde bankaya ibraz edilip karşılıksız işlemi yapılan çeklerde, karşılıksız çek düzenleme suçu nedeniyle icra ceza mahkemesine şikâyette bulunmak da mümkündür. İbraz ve zamanaşımı sürelerinin dikkatle takip edilmesi gerekir.',
    answerEn: 'Cheques, promissory notes and bills of exchange that meet the formal requirements can be enforced more quickly through the special attachment procedure for negotiable instruments. For a cheque presented to the bank in time and recorded as unpaid, a criminal complaint for issuing a bounced cheque can also be filed with the enforcement criminal court. Presentment and limitation periods must be followed carefully.',
  },
  {
    area: TICARET,
    question: 'Şirket kuruluşunda ve şirketin işleyişinde hukuki danışmanlık neden önemlidir?',
    questionEn: 'Why is legal advice important when setting up and running a company?',
    answer: 'Esas sözleşmenin ortakların gerçek iradesine uygun hazırlanması, genel kurul ve yönetim kurulu kararlarının usulüne uygun alınması, sermaye artırımı veya birleşme ve devralma işlemlerinin hukuka uygun yürütülmesi, ileride doğabilecek ortaklık uyuşmazlıkları ve iptal davaları riskini azaltır. Ayrıca kanunda belirlenen sermaye eşiğini aşan anonim şirketlerin sözleşmeli avukat bulundurması, Avukatlık Kanunu’nun 35. maddesi gereğince zorunludur.',
    answerEn: 'Drafting the articles of association to reflect the shareholders’ real intentions, adopting general assembly and board resolutions properly, and carrying out capital increases, mergers and acquisitions lawfully reduce the risk of future shareholder disputes and annulment actions. In addition, joint stock companies above the capital threshold set by law are required to retain a contracted lawyer under Article 35 of the Attorneyship Law.',
  },
  {
    area: TICARET,
    question: 'Şirket ortakları arasındaki anlaşmazlıklarda ortaklıktan çıkma veya çıkarılma nasıl mümkün olur?',
    questionEn: 'How can a shareholder leave or be excluded from a company in a dispute?',
    answer: 'Şirket sözleşmesinde öngörülen sebeplerin gerçekleşmesi veya ortaklığın devamını çekilmez kılan haklı sebeplerin varlığı hâlinde, ortaklıktan çıkma ya da ortağın çıkarılması dava yoluyla istenebilir. Bu süreçte payın gerçek değeri ve azınlık hakları mahkemece bilirkişi incelemesiyle belirlenir.',
    answerEn: 'Where grounds set out in the articles of association arise, or there are just causes that make continuing the partnership unbearable, leaving the company or excluding a shareholder can be requested through the courts. The real value of the share and the protection of minority rights are determined by the court with an expert examination.',
  },
  {
    area: TICARET,
    question: 'Haksız rekabet eylemlerine karşı işletmeler hangi haklara sahiptir?',
    questionEn: 'What rights do businesses have against unfair competition?',
    answer: 'Yanıltıcı reklamlar, ticari sırların izinsiz kullanılması, başka bir işletmenin ürün veya unvanıyla karışıklık yaratılması ya da çalışanların ayartılması gibi dürüstlük kuralına aykırı davranışlar haksız rekabet oluşturur. Zarar gören işletme; haksız rekabetin tespiti, önlenmesi, sonuçlarının ortadan kaldırılması ve maddi ve manevi tazminat davaları açabilir.',
    answerEn: 'Conduct contrary to good faith, such as misleading advertising, unauthorised use of trade secrets, creating confusion with another business’s products or trade name, or poaching employees, constitutes unfair competition. The affected business can file actions to establish and stop the unfair competition, remove its effects and claim material and moral damages.',
  },

  // ---------------------------------------------------------------- İcra ve İflas Hukuku
  {
    area: ICRA,
    question: 'Hakkımda icra takibi başlatıldı; ödeme emrine itiraz süresi ne kadardır?',
    questionEn: 'Enforcement proceedings have been started against me. What is the deadline to object to the payment order?',
    answer: 'İtiraz süresi takibin türüne göre değişir ve kesindir. Genel haciz yoluyla ilamsız takiplerde ödeme emrinin tebliğinden itibaren 7 gün içinde icra dairesine; çek, bono veya poliçeye dayanan kambiyo senetlerine özgü takiplerde ise 5 gün içinde icra mahkemesine itiraz edilmelidir. Süresinde itiraz edilmezse takip kesinleşir ve haciz aşamasına geçilir.',
    answerEn: 'The deadline depends on the type of proceedings and is strict. In ordinary proceedings without a court judgment, the objection must be made to the enforcement office within 7 days of service of the payment order; in proceedings based on cheques, promissory notes or bills of exchange, it must be made to the enforcement court within 5 days. If no objection is made in time, the proceedings become final and attachment can follow.',
  },
  {
    area: ICRA,
    question: 'Borçlunun itirazıyla duran icra takibi nasıl devam ettirilir?',
    questionEn: 'How can enforcement proceedings stopped by the debtor’s objection be continued?',
    answer: 'Borçlunun itirazı üzerine duran takibi devam ettirmek için alacaklı, alacağın niteliğine göre iki yoldan birini kullanabilir: Alacak İcra ve İflas Kanunu’nun 68. maddesinde sayılan belgelerden birine dayanıyorsa altı ay içinde icra mahkemesinde itirazın kaldırılması; genel delillerle ispat gerekiyorsa bir yıl içinde genel mahkemelerde itirazın iptali davası açılabilir.',
    answerEn: 'To continue proceedings stopped by the debtor’s objection, the creditor can take one of two routes depending on the claim: if it is based on one of the documents listed in Article 68 of the Enforcement and Bankruptcy Law, a request to lift the objection can be made to the enforcement court within six months; if proof by ordinary evidence is needed, an action to set aside the objection can be filed in the general courts within one year.',
  },
  {
    area: ICRA,
    question: 'Borçlunun mal kaçırmasını önlemek için ihtiyati haciz istenebilir mi?',
    questionEn: 'Can a precautionary attachment be requested to stop a debtor hiding assets?',
    answer: 'Evet. Rehinle güvence altına alınmamış ve vadesi gelmiş bir para alacağında (borçlunun mal kaçırma hazırlığında olması gibi bazı hâllerde vadesi gelmemiş alacaklarda da) alacaklı mahkemeden ihtiyati haciz kararı isteyebilir. Mahkeme, alacağı yaklaşık olarak ispat eden belgelere dayanarak ve kural olarak teminat karşılığında borçlunun malvarlığına geçici olarak el konulmasına karar verebilir.',
    answerEn: 'Yes. For a matured monetary claim not secured by a pledge (and in some cases, such as a debtor preparing to hide assets, for claims not yet due), the creditor can ask the court for a precautionary attachment. On the basis of documents that make the claim probable, and generally against security, the court can order the debtor’s assets to be provisionally seized.',
  },
  {
    area: ICRA,
    question: 'Borçlu olmadığım hâlde icra takibine uğrarsam veya ödemek zorunda kalırsam ne yapabilirim?',
    questionEn: 'What can I do if I face enforcement for a debt I do not owe, or I was forced to pay it?',
    answer: 'Hakkında haksız icra takibi başlatılan veya borç tehdidi altında bulunan kişi, borçlu olmadığının tespiti için menfi tespit davası açabilir. Kişi icra tehdidi altında borçlu olmadığı bir parayı ödemek zorunda kalmışsa, ödeme tarihinden itibaren bir yıl içinde paranın iadesi için istirdat davası açabilir.',
    answerEn: 'A person facing unjustified enforcement proceedings or a disputed debt can file an action for a declaration of non-indebtedness. If they were forced to pay money they did not owe under threat of enforcement, they can file an action for restitution within one year of the payment.',
  },
  {
    area: ICRA,
    question: 'Mali darboğaza giren şirketler ve borçlular için konkordato süreci nasıl işler?',
    questionEn: 'How does the composition (konkordato) procedure work for companies and debtors in financial difficulty?',
    answer: 'İflasın ertelenmesi kurumu 2018 yılında kaldırılmış; borçlarını vadesinde ödeyemeyen veya ödeyememe tehlikesi altında bulunan borçluların mali yapılarını iyileştirmek ve iflastan korunmak için başvurabileceği temel yol konkordato olmuştur. Asliye ticaret mahkemesine sunulan inandırıcı bir ön projeyle geçici ve kesin mühlet alınır; alacaklıların kanundaki çoğunlukla onayıyla borçlar vadelendirilebilir veya indirime tabi tutulabilir.',
    answerEn: 'The postponement of bankruptcy was abolished in 2018, and composition (konkordato) has become the main route for debtors who cannot pay their debts as they fall due, or are at risk of being unable to, to restructure and avoid bankruptcy. With a credible preliminary project submitted to the commercial court, provisional and definitive moratoriums are obtained; with the approval of the statutory majority of creditors, debts can be rescheduled or reduced.',
  },

  // ---------------------------------------------------------------- Tüketici Hukuku
  {
    area: TUKETICI,
    question: 'Tüketici uyuşmazlıklarında tüketici hakem heyetine mi, tüketici mahkemesine mi başvurulur?',
    questionEn: 'In consumer disputes, should I apply to the consumer arbitration committee or the consumer court?',
    answer: 'Görevli merci uyuşmazlığın parasal değerine göre belirlenir; bu sınır her yıl başında Ticaret Bakanlığınca yeniden değerleme oranında güncellenir. Güncel sınırın altındaki uyuşmazlıklarda tüketici hakem heyetine başvuru zorunludur. Sınırın üzerindeki uyuşmazlıklarda ise önce arabulucuya başvurulmalı, anlaşma sağlanamazsa tüketici mahkemesinde dava açılmalıdır.',
    answerEn: 'The competent body depends on the monetary value of the dispute; the threshold is updated at the start of each year by the Ministry of Trade in line with the revaluation rate. Disputes below the current threshold must go to the consumer arbitration committee. For disputes above it, a mediator must be approached first, and if no agreement is reached, a case is filed at the consumer court.',
  },
  {
    area: TUKETICI,
    question: 'Satın aldığım ürün veya hizmet ayıplı çıkarsa hangi haklara sahibim?',
    questionEn: 'What are my rights if a product or service I bought is defective?',
    answer: '6502 sayılı Tüketicinin Korunması Hakkında Kanun uyarınca malın ayıplı çıkması hâlinde tüketici; sözleşmeden dönerek bedelin iadesini, ayıp oranında bedelden indirim yapılmasını, aşırı masraf gerektirmiyorsa ücretsiz onarımı veya imkân varsa malın ayıpsız bir benzeriyle değiştirilmesini isteyebilir. Satıcı, tüketicinin seçtiği talebi yerine getirmekle yükümlüdür.',
    answerEn: 'Under the Consumer Protection Law No. 6502, if goods are defective the consumer can choose to withdraw from the contract and get a refund, to have the price reduced in proportion to the defect, to have the goods repaired free of charge unless this would be disproportionately costly, or, where possible, to have them replaced with a non-defective equivalent. The seller must fulfil the option chosen by the consumer.',
  },
  {
    area: TUKETICI,
    question: 'İnternet alışverişlerinde ve devre tatil sözleşmelerinde cayma hakkı nasıl kullanılır?',
    questionEn: 'How does the right of withdrawal work for online purchases and timeshare contracts?',
    answer: 'Mesafeli satış sözleşmelerinde tüketici, kanunda sayılan istisnalar (kişiye özel üretilen ürünler, hijyen ürünleri vb.) dışında teslimden itibaren 14 gün içinde gerekçe göstermeden ve cezai şart ödemeden cayma hakkını kullanabilir. Devre tatil ve devre mülk sözleşmelerinde de 14 günlük cayma hakkı vardır; şekil şartlarına uyulmaması sözleşmenin geçersizliğini gündeme getirebilir.',
    answerEn: 'In distance sales, apart from the exceptions listed in the law (personalised goods, hygiene products, etc.), the consumer can withdraw within 14 days of delivery without giving reasons and without paying a penalty. Timeshare and holiday ownership contracts also carry a 14-day right of withdrawal, and failure to meet the formal requirements can make the contract invalid.',
  },
  {
    area: TUKETICI,
    question: 'Tüketici hakem heyeti kararına nasıl itiraz edilir?',
    questionEn: 'How can a decision of the consumer arbitration committee be challenged?',
    answer: 'Tüketici hakem heyeti kararları tarafları bağlar. Karara itiraz etmek isteyen tüketici veya satıcı, kararın tebliğinden itibaren 15 gün içinde tüketici mahkemesine başvurabilir. İtiraz kararın icrasını kendiliğinden durdurmaz; ancak mahkeme talep üzerine icranın tedbiren durdurulmasına karar verebilir.',
    answerEn: 'Decisions of the consumer arbitration committee are binding on the parties. A consumer or seller who wishes to challenge a decision can apply to the consumer court within 15 days of its service. The challenge does not automatically suspend enforcement, but the court can order a suspension on request as an interim measure.',
  },
  {
    area: TUKETICI,
    question: 'Abonelik, kredi kartı, paket tur veya yanıltıcı reklam uyuşmazlıklarında nereye başvurulur?',
    questionEn: 'Where can I apply in disputes over subscriptions, credit cards, package tours or misleading advertising?',
    answer: 'Tüketici kredisi, kredi kartı, abonelik veya paket tur sözleşmelerinden doğan iade ve tazminat talepleri, parasal sınıra göre tüketici hakem heyetinde veya arabuluculuk sonrasında tüketici mahkemesinde çözülür. Ayrıca yanıltıcı reklam ve haksız ticari uygulamalar için Ticaret Bakanlığı bünyesindeki Reklam Kurulu’na, rekabeti bozan uygulamalar için Rekabet Kurumu’na başvurulabilir.',
    answerEn: 'Refund and compensation claims arising from consumer loans, credit cards, subscriptions or package tours are resolved, depending on the monetary threshold, by the consumer arbitration committee or, after mediation, by the consumer court. In addition, misleading advertising and unfair commercial practices can be reported to the Advertising Board of the Ministry of Trade, and anti-competitive practices to the Competition Authority.',
  },

  // ---------------------------------------------------------------- Sigorta Hukuku
  {
    area: SIGORTA,
    question: 'Trafik kazasından sonra sigorta şirketine dava açmadan önce yazılı başvuru zorunlu mudur?',
    questionEn: 'Is a written application to the insurer mandatory before suing after a traffic accident?',
    answer: 'Evet. 2918 sayılı Karayolları Trafik Kanunu’nun 97. maddesi uyarınca zarar gören kişinin, zorunlu trafik sigortası şirketine karşı dava veya tahkim yoluna gitmeden önce sigorta şirketine yazılı olarak başvurması gerekir. Sigorta şirketi başvurudan itibaren 15 gün içinde cevap vermez veya talebi reddederse dava ya da tahkim yolu açılır.',
    answerEn: 'Yes. Under Article 97 of the Highway Traffic Law No. 2918, the injured party must apply in writing to the compulsory traffic insurer before going to court or arbitration against it. If the insurer does not respond within 15 days of the application, or rejects it, the way to court or arbitration is open.',
  },
  {
    area: SIGORTA,
    question: 'Trafik kazalarında araç değer kaybı ve bedeni zarar tazminatı nasıl alınır?',
    questionEn: 'How is compensation obtained for diminished vehicle value and personal injury after a traffic accident?',
    answer: 'Kazada kusuru olmayan veya kısmen kusurlu olan araç sahibi, onarım sonrasında aracın ikinci el değerinde oluşan düşüşü (değer kaybı) karşı tarafın zorunlu trafik sigortasından isteyebilir. Yaralanma veya ölüm hâlinde ise sürekli iş göremezlik, tedavi giderleri ve destekten yoksun kalma tazminatları, aktüerya hesabı ve kusur oranları çerçevesinde poliçe limitleri içinde sigortadan, limiti aşan kısım ise sürücü ve işletenden istenebilir.',
    answerEn: 'A vehicle owner who was not at fault, or only partly at fault, can claim the fall in the car’s second-hand value after repair from the other party’s compulsory traffic insurer. In cases of injury or death, permanent incapacity, medical expenses and loss-of-support compensation can be claimed from the insurer within the policy limits, based on actuarial calculations and fault ratios, and any excess from the driver and the vehicle’s keeper.',
  },
  {
    area: SIGORTA,
    question: 'Kasko, yangın, sel veya deprem hasarında sigorta şirketi ödemeyi reddederse ne yapılabilir?',
    questionEn: 'What can be done if the insurer refuses to pay for motor, fire, flood or earthquake damage?',
    answer: 'Sigorta şirketinin poliçe şartlarını dar yorumlayarak hasar bedelini reddetmesi veya eksik ödemesi hâlinde; ekspertiz raporları, poliçe metni ve hasar delilleri incelenerek eksik bedelin tahsili için Sigorta Tahkim Komisyonu’na veya asliye ticaret mahkemesine başvurulabilir. Ödeme alınmış olsa bile imzalanan ibranamenin kapsamı mutlaka değerlendirilmelidir.',
    answerEn: 'If the insurer rejects or underpays a claim by interpreting the policy terms narrowly, an application can be made to the Insurance Arbitration Commission or the commercial court to recover the shortfall, after reviewing the loss adjuster’s reports, the policy and the evidence of damage. Even if a payment has been received, the scope of any release signed should be assessed.',
  },
  {
    area: SIGORTA,
    question: 'Sigorta Tahkim Komisyonu ile mahkeme yolu arasındaki fark nedir?',
    questionEn: 'What is the difference between the Insurance Arbitration Commission and the courts?',
    answer: 'Sigorta Tahkim Komisyonu, üye sigorta şirketleriyle yaşanan uyuşmazlıkların genellikle dosya üzerinden ve mahkemelere göre daha kısa sürede çözüldüğü, sigorta uyuşmazlıklarına özgü bir başvuru merciidir. Uyuşmazlığın niteliğine, delillere (örneğin tanık dinlenmesi gerekip gerekmediğine) ve talep tutarına göre hangi yolun daha uygun olduğu somut dosyada belirlenir.',
    answerEn: 'The Insurance Arbitration Commission is a body dedicated to insurance disputes, where disputes with member insurers are usually resolved on the documents and faster than in court. Which route is more suitable is decided case by case, depending on the nature of the dispute, the evidence (for example, whether witnesses need to be heard) and the amount claimed.',
  },
  {
    area: SIGORTA,
    question: 'Sigorta şirketinin açtığı rücu davası ne anlama gelir?',
    questionEn: 'What is a recourse action brought by an insurer?',
    answer: 'Sigorta şirketi, sigortalısına veya zarar gören üçüncü kişiye tazminat ödedikten sonra, kanun veya poliçe şartları gereğince kusurlu üçüncü kişiye (alkollü veya ehliyetsiz araç kullanma gibi ağır ihlallerde kendi sigortalısına) ödediği tutarı geri almak için dava açabilir. Buna rücu davası denir; hem kusur dağılımı hem de poliçe istisnaları yönünden teknik bir savunma gerektirir.',
    answerEn: 'After paying compensation to its insured or to an injured third party, an insurer can sue the party at fault (or, in serious breaches such as drink-driving or driving without a licence, its own insured) to recover the amount paid, under the law or the policy terms. This is called a recourse action, and defending it requires a technical analysis of both fault allocation and policy exclusions.',
  },

  // ---------------------------------------------------------------- Sözleşmeler ve Borçlar Hukuku
  {
    area: BORCLAR,
    question: 'Bir sözleşmeyi imzalamadan önce hukuki incelemeden geçirmek neden önemlidir?',
    questionEn: 'Why is it important to have a contract reviewed before signing?',
    answer: 'Türk Borçlar Kanunu’nda temel ilke sözleşme özgürlüğü olduğundan taraflar, emredici hükümlere aykırı olmamak şartıyla oldukça bağlayıcı cezai şartlar, yetki kayıtları ve fesih koşulları kararlaştırabilir. İmzadan önce yapılan hukuki inceleme, gizli riskleri, dengesiz sorumluluk hükümlerini ve belirsiz ifadeleri ortaya çıkararak ileride yüksek maliyetli uyuşmazlıklar yaşanması riskini azaltır.',
    answerEn: 'Because freedom of contract is the basic principle of the Turkish Code of Obligations, parties can agree on quite binding penalty clauses, jurisdiction clauses and termination terms, provided they do not breach mandatory rules. A legal review before signing brings hidden risks, unbalanced liability clauses and vague wording to light, reducing the risk of costly disputes later.',
  },
  {
    area: BORCLAR,
    question: 'Karşı taraf sözleşmedeki yükümlülüklerini yerine getirmezse hangi haklara sahibim?',
    questionEn: 'What are my rights if the other party does not perform the contract?',
    answer: 'Borçlu temerrüde düşerse (borcunu zamanında veya gereği gibi yerine getirmezse) alacaklı, duruma göre ihtarname göndererek uygun bir süre verdikten sonra; aynen ifa ile gecikme tazminatı isteyebilir, ifadan vazgeçerek müspet zararının giderilmesini talep edebilir ya da sözleşmeden dönerek veya sözleşmeyi feshederek uğradığı zararın tazminini dava yoluyla isteyebilir.',
    answerEn: 'If the debtor defaults (fails to perform on time or properly), the creditor, usually after sending a formal notice and granting a reasonable period, can demand performance plus damages for delay, waive performance and claim expectation damages, or withdraw from or terminate the contract and claim compensation for the loss suffered through the courts.',
  },
  {
    area: BORCLAR,
    question: 'Her sözleşme adi yazılı şekilde geçerli midir? Hangi sözleşmelerde özel şekil şartı aranır?',
    questionEn: 'Is every contract valid in simple written form? Which contracts require a special form?',
    answer: 'Hayır. Sözleşmelerin çoğu şekle bağlı olmasa da bazıları kanunen sıkı şekil şartlarına tabidir. Örneğin taşınmaz satış vaadi sözleşmesi noterde düzenleme şeklinde, ölünceye kadar bakma sözleşmesi resmî vasiyetname şeklinde yapılmalıdır; kefalet sözleşmesi ise kefilin sorumlu olacağı azami tutarı ve kefalet tarihini kendi el yazısıyla yazması şartıyla geçerlidir. Şekil şartına uyulmaması sözleşmeyi geçersiz kılar.',
    answerEn: 'No. Although most contracts are not subject to any form, some must meet strict statutory form requirements. For example, a promise to sell real estate must be executed before a notary and a life-long care contract in the form of an official will, while a guarantee is valid only if the guarantor writes the maximum amount of liability and the date in their own handwriting. Failure to observe the required form makes the contract invalid.',
  },
  {
    area: BORCLAR,
    question: 'Aralarında sözleşme bulunmayan kişiler arasında zarar doğarsa ne yapılır?',
    questionEn: 'What happens when one person causes loss to another with whom they have no contract?',
    answer: 'Bir kimsenin kusurlu ve hukuka aykırı bir davranışla başkasına zarar vermesi haksız fiil oluşturur; zarar gören maddi ve manevi tazminat davası açabilir. Haklı bir sebep olmaksızın başkasının malvarlığından veya emeğinden zenginleşen kişiye karşı ise sebepsiz zenginleşme davası açılabilir. Her iki talepte de öğrenmeden itibaren iki yıllık ve her hâlde on yıllık zamanaşımı süreleri uygulanır.',
    answerEn: 'Causing loss to another through culpable and unlawful conduct is a tort, and the injured party can claim material and moral damages. Against someone who is enriched from another’s assets or work without a valid reason, an action for unjust enrichment can be filed. Both claims are subject to a limitation period of two years from learning of the facts and, in any event, ten years.',
  },
  {
    area: BORCLAR,
    question: 'Eser, franchise, acentelik, dağıtım ve gizlilik sözleşmelerinde en sık hangi uyuşmazlıklar yaşanır?',
    questionEn: 'Which disputes most often arise in works, franchise, agency, distribution and confidentiality agreements?',
    answer: 'Eser (inşaat, yazılım, imalat) sözleşmelerinde gecikme ve ayıplı ifa; franchise, acentelik ve dağıtım sözleşmelerinde münhasırlık ihlali, denkleştirme (portföy) tazminatı ve haksız fesih uyuşmazlıkları öne çıkar. Gizlilik sözleşmelerinde ise ticari sırrın kapsamının ve ihlal hâlindeki cezai şartın açıkça tanımlanması ispat bakımından belirleyicidir.',
    answerEn: 'In contracts for work (construction, software, manufacturing), delay and defective performance are the main issues; in franchise, agency and distribution agreements, breaches of exclusivity, goodwill indemnity and unjustified termination. In confidentiality agreements, clearly defining the scope of the trade secret and the penalty for breach is decisive for proof.',
  },

  // ---------------------------------------------------------------- İdare Hukuku
  {
    area: IDARE,
    question: 'İptal davası ile tam yargı (tazminat) davası arasındaki fark nedir?',
    questionEn: 'What is the difference between an action for annulment and a full remedy action?',
    answer: 'İptal davası, idarenin (bakanlık, belediye, valilik vb.) hukuka aykırı bir işleminin yetki, şekil, sebep, konu veya amaç yönünden iptal edilerek ortadan kaldırılması için açılır. Tam yargı davası ise idarenin hukuka aykırı işlemi veya hizmet kusuru nedeniyle hakları zarar görenlerin maddi ve manevi zararlarının tazmini için açılan davadır.',
    answerEn: 'An action for annulment seeks to have an unlawful act of the administration (ministry, municipality, governorship, etc.) set aside on grounds of authority, form, cause, subject or purpose. A full remedy action is filed to recover the material and moral damage suffered by those whose rights were harmed by an unlawful act or a service fault of the administration.',
  },
  {
    area: IDARE,
    question: 'İdari işlemlere karşı dava açma süresi ne kadardır?',
    questionEn: 'What is the time limit for challenging administrative acts?',
    answer: '2577 sayılı İdari Yargılama Usulü Kanunu’nun 7. maddesi uyarınca, özel kanunlarda ayrı bir süre öngörülmemişse idare mahkemelerinde dava açma süresi işlemin yazılı bildiriminden itibaren 60 gündür. Ancak kentsel dönüşüm, kamu ihalesi veya bazı belediye yaptırımları gibi alanlarda çok daha kısa özel süreler bulunabildiğinden tebligatın hemen incelenmesi büyük önem taşır.',
    answerEn: 'Under Article 7 of the Administrative Procedure Law No. 2577, unless a special law provides otherwise, the time limit for filing a case at the administrative court is 60 days from written notification of the act. However, some areas, such as urban regeneration, public procurement and certain municipal sanctions, have much shorter special time limits, so it is important to review any notification immediately.',
  },
  {
    area: IDARE,
    question: 'İdare mahkemesinde dava açmak işlemin uygulanmasını durdurur mu?',
    questionEn: 'Does filing a case at the administrative court stop the act from being enforced?',
    answer: 'Hayır. İdari dava açılması, dava konusu işlemin (yıkım, mühürleme, para cezası, atama vb.) uygulanmasını kural olarak kendiliğinden durdurmaz. İşlemin uygulanması hâlinde telafisi güç veya imkânsız zararların doğması ve işlemin açıkça hukuka aykırı olması şartları birlikte gerçekleşiyorsa, mahkemeden ayrıca yürütmenin durdurulması istenmelidir.',
    answerEn: 'No. As a rule, filing an administrative case does not in itself stop the contested act (demolition, sealing, a fine, an appointment, etc.) from being carried out. Where enforcement would cause damage that is difficult or impossible to remedy and the act is clearly unlawful, a stay of execution must be requested from the court separately.',
  },
  {
    area: IDARE,
    question: 'Kamulaştırma ve kamulaştırmasız el atma durumlarında taşınmaz malikinin hakları nelerdir?',
    questionEn: 'What are a property owner’s rights in expropriation and de facto expropriation?',
    answer: 'İdarenin kamu yararı amacıyla bir taşınmazı bedelini ödeyerek alması kamulaştırmadır; malik, belirlenen bedelin gerçek değerin altında kalması hâlinde bedel tespiti sürecinde itiraz edebilir ve delil sunabilir. İdarenin usulüne uygun kamulaştırma yapmadan taşınmaza fiilen veya imar planıyla el koyması hâlinde ise malik, kamulaştırmasız el atma nedeniyle bedel ve geriye dönük ecrimisil davası açabilir.',
    answerEn: 'Expropriation is the acquisition of property by the administration for public benefit against payment; if the price set is below the real value, the owner can object and submit evidence in the valuation proceedings. If the administration takes over the property physically or through a zoning plan without a proper expropriation, the owner can file an action for its value and for compensation for past use.',
  },
  {
    area: IDARE,
    question: 'Kentsel dönüşüm (riskli yapı) ve kamu ihalesi kararlarına karşı nasıl bir yol izlenir?',
    questionEn: 'How can urban regeneration (risky building) and public procurement decisions be challenged?',
    answer: 'Riskli yapı tespiti veya yıkım kararlarına karşı 6306 sayılı Kanun’da öngörülen kısa itiraz ve dava sürelerine dikkat edilmelidir. Kamu ihalesi uyuşmazlıklarında ise dava açılmadan önce sırasıyla ihaleyi yapan idareye şikâyet ve ardından Kamu İhale Kurumu’na itirazen şikâyet başvurusu yapılması zorunludur.',
    answerEn: 'For risky building determinations or demolition orders, the short objection and filing deadlines under Law No. 6306 must be observed. In public procurement disputes, a complaint to the contracting authority followed by an objection to the Public Procurement Authority are mandatory steps before filing a case.',
  },

  // ---------------------------------------------------------------- Vergi Hukuku
  {
    area: VERGI,
    question: 'Vergi veya ceza ihbarnamesi tebliğ edildiğinde dava açma süresi ne kadardır?',
    questionEn: 'What is the time limit for suing after receiving a tax or penalty assessment?',
    answer: 'Vergi ve ceza ihbarnamelerine karşı vergi mahkemesinde dava açma süresi, ihbarnamenin tebliğinden itibaren 30 gündür. Ödeme emirlerine karşı açılacak davalarda ise 6183 sayılı Kanun uyarınca 15 günlük daha kısa bir süre söz konusu olduğundan tebligat tarihinin mutlaka kayıt altına alınması gerekir.',
    answerEn: 'The time limit for challenging a tax or penalty assessment at the tax court is 30 days from its service. Cases against payment orders are subject to a shorter 15-day limit under Law No. 6183, so the date of service should always be recorded.',
  },
  {
    area: VERGI,
    question: 'Vergi uyuşmazlıklarında uzlaşma yoluna mı, dava yoluna mı gidilmelidir?',
    questionEn: 'Should a tax dispute be settled by reconciliation or taken to court?',
    answer: 'Mükellefler, tarhiyat öncesi veya sonrası uzlaşma talep ederek vergi aslı ve cezalarında idareyle indirimli bir anlaşma yolunu deneyebilir. Uzlaşma sağlanırsa dava açılamaz; sağlanamazsa kalan dava süresi içinde, bu süre dolmuş veya 15 günden az kalmışsa tutanağın tebliğinden itibaren 15 gün içinde dava açılabilir. Hangi yolun daha uygun olduğu, tarhiyatın hukuki dayanağı ve usul hataları incelenerek belirlenir.',
    answerEn: 'Taxpayers can request reconciliation before or after the assessment and try to agree a reduction of the tax and penalties with the administration. If reconciliation is reached, no case can be filed; if not, a case can be filed within the remaining time limit, or within 15 days of service of the report if that limit has expired or less than 15 days remain. The better route is chosen after examining the legal basis of the assessment and any procedural errors.',
  },
  {
    area: VERGI,
    question: 'Vergi mahkemesinde dava açmak verginin tahsilini durdurur mu?',
    questionEn: 'Does suing at the tax court stop collection of the tax?',
    answer: 'Vergi ve ceza ihbarnamesine karşı süresinde açılan davalar, ihtirazi kayıtla verilen beyannameler hariç, kural olarak tahsil işlemlerini kendiliğinden durdurur. Ancak kesinleşmiş kamu alacağı için gönderilen ödeme emrine karşı açılan davalarda tahsilat kendiliğinden durmaz; mahkemeden ayrıca yürütmenin durdurulması istenmesi gerekir.',
    answerEn: 'A case filed in time against a tax or penalty assessment generally suspends collection automatically, except for returns filed with reservation. However, a case against a payment order issued for a finalised public receivable does not automatically stop collection; a stay of execution must be requested from the court separately.',
  },
  {
    area: VERGI,
    question: 'Vergi ziyaı, usulsüzlük ve vergi kaçakçılığı arasındaki fark nedir?',
    questionEn: 'What is the difference between tax loss, irregularity and tax evasion?',
    answer: 'Vergi ziyaı ve usulsüzlük, idari para cezası gerektiren vergi kabahatleridir ve uyuşmazlıkları vergi mahkemelerinde görülür. Sahte veya içeriği itibarıyla yanıltıcı belge düzenleme ya da kullanma, defter gizleme gibi Vergi Usul Kanunu’nun 359. maddesindeki fiiller ise hapis cezası öngören vergi suçlarıdır; vergi davasının yanında asliye ceza mahkemesinde ayrı bir yargılamaya konu olur.',
    answerEn: 'Tax loss and irregularity are tax misdemeanours punished with administrative fines, and disputes about them are heard by the tax courts. Acts under Article 359 of the Tax Procedure Law, such as issuing or using forged or misleading documents or concealing books, are tax offences punishable by imprisonment and lead to separate criminal proceedings alongside the tax case.',
  },
  {
    area: VERGI,
    question: 'Gümrük vergisi ve cezalarına karşı doğrudan vergi mahkemesinde dava açılabilir mi?',
    questionEn: 'Can customs duties and penalties be challenged directly at the tax court?',
    answer: 'Hayır. 4458 sayılı Gümrük Kanunu uyarınca ek tahakkuk ve gümrük para cezalarına karşı doğrudan dava açılamaz; önce tebliğden itibaren 15 gün içinde üst makama itiraz edilmesi gerekir. İtirazın reddi hâlinde ret kararının tebliğinden itibaren 30 gün içinde vergi mahkemesinde dava açılabilir.',
    answerEn: 'No. Under the Customs Law No. 4458, additional assessments and customs fines cannot be challenged directly in court; an objection must first be made to the higher authority within 15 days of service. If the objection is rejected, a case can be filed at the tax court within 30 days of service of the rejection.',
  },

  // ---------------------------------------------------------------- Sosyal Güvenlik Hukuku
  {
    area: SGK,
    question: 'Sigortasız veya eksik primle çalıştırıldım; hizmet tespit davasını ne zamana kadar açabilirim?',
    questionEn: 'I was employed without insurance or with underpaid premiums. Until when can I file a service determination case?',
    answer: 'Sigortasız geçen veya gerçek ücretin altında bildirilen çalışma sürelerinin tespiti için açılan hizmet tespit davası, kural olarak hizmetin geçtiği yılın sonundan başlayarak beş yıllık hak düşürücü süre içinde açılmalıdır. Ancak işe giriş bildirgesinin SGK’ya verilmiş olması veya kurumun çalışmadan haberdar olması gibi Yargıtay içtihatlarıyla belirlenen istisnai hâllerde bu süre uygulanmayabilir.',
    answerEn: 'A case to establish periods worked without insurance or reported below the real wage must generally be filed within a strict five-year period starting from the end of the year in which the work was done. In exceptional cases recognised by Court of Cassation case law, such as where an employment start notice was filed with the Social Security Institution or the Institution otherwise knew of the work, this limit may not apply.',
  },
  {
    area: SGK,
    question: 'SGK işlemlerine karşı doğrudan mahkemede dava açılabilir mi?',
    questionEn: 'Can Social Security Institution decisions be challenged directly in court?',
    answer: 'Hayır. 7036 sayılı İş Mahkemeleri Kanunu’nun 4. maddesi uyarınca, hizmet akdine dayalı sigortalılık sürelerinin tespiti davaları dışında, Sosyal Güvenlik Kurumu’na karşı açılacak davalardan önce kuruma başvurulması zorunludur. Kurum başvuruyu reddederse veya 60 gün içinde cevap vermezse dava yolu açılır.',
    answerEn: 'No. Under Article 4 of the Labour Courts Law No. 7036, except for cases establishing periods of insured employment under a contract of service, an application to the Social Security Institution is required before suing it. If the Institution rejects the application or does not respond within 60 days, the way to court is open.',
  },
  {
    area: SGK,
    question: 'Yurt dışı hizmet borçlanması ve fiili hizmet süresi zammı (yıpranma payı) davaları neleri kapsar?',
    questionEn: 'What do foreign service buy-back and actual service credit (wear allowance) cases cover?',
    answer: 'Yurt dışında çalışmış veya ev kadını olarak bulunmuş Türk vatandaşlarının borçlanma statüsünün tespiti, sigorta başlangıç tarihinin yurt dışındaki ilk işe giriş tarihi olarak kabulü ve aylık hesaplama uyuşmazlıkları bu kapsamdadır. Fiili hizmet süresi zammı davaları ise ağır ve yıpratıcı işlerde çalışanların eksik bildirilen yıpranma günlerinin tespiti ve emeklilik yaşından düşülmesi amacıyla açılır.',
    answerEn: 'These cover disputes about the buy-back status of Turkish citizens who worked abroad or lived abroad as homemakers, recognition of the first employment abroad as the insurance start date, and pension calculations. Actual service credit cases are filed by people in heavy and arduous jobs to establish under-reported wear days and have them deducted from the retirement age.',
  },
  {
    area: SGK,
    question: 'Yaşlılık, malullük veya ölüm aylığı talebinin reddi ya da eksik hesaplanması hâlinde ne yapılabilir?',
    questionEn: 'What can be done if an old-age, disability or survivor’s pension is refused or miscalculated?',
    answer: 'Emeklilik şartlarının oluşmadığı gerekçesiyle aylık bağlanmaması, malullük oranının düşük belirlenmesi, ölüm (dul veya yetim) aylığının kesilmesi ya da aylığın hatalı hesaplanması hâllerinde önce SGK’ya yazılı itirazda bulunulur. Talep reddedilirse iş mahkemesinde kurum işleminin iptali ve hak edilen aylıkların faiziyle ödenmesi için dava açılabilir.',
    answerEn: 'Where a pension is refused on the ground that the conditions are not met, the disability rate is set too low, a survivor’s (widow’s or orphan’s) pension is stopped or the pension is miscalculated, a written objection is first made to the Social Security Institution. If it is rejected, a case can be filed at the labour court to annul the decision and recover the pension owed with interest.',
  },
  {
    area: SGK,
    question: 'Genel sağlık sigortası, işsizlik ödeneği ve bireysel emeklilik uyuşmazlıkları nasıl çözülür?',
    questionEn: 'How are disputes over general health insurance, unemployment benefit and private pensions resolved?',
    answer: 'Hatalı genel sağlık sigortası prim borçları, sağlık giderlerinin kurumca karşılanmaması veya işsizlik ödeneği talebinin haksız reddi durumlarında, ilgili idari başvurulardan sonra yargı yoluna gidilebilir. Bireysel emeklilik sözleşmelerinden kaynaklanan kesinti, devlet katkısı veya sistemden ayrılma uyuşmazlıkları ise sözleşmenin niteliğine göre tüketici veya ticaret hukuku çerçevesinde değerlendirilir.',
    answerEn: 'Incorrect general health insurance premium debts, refusal to cover medical expenses or unjustified rejection of unemployment benefit can be taken to court after the relevant administrative applications. Disputes over deductions, state contributions or leaving the private pension system are assessed under consumer or commercial law, depending on the nature of the contract.',
  },

  // ---------------------------------------------------------------- Yabancılar ve Vatandaşlık Hukuku
  {
    area: YABANCILAR,
    question: 'Yabancıların Türkiye’de ikamet ve çalışma izni başvuruları nasıl yürütülür?',
    questionEn: 'How do foreigners apply for residence and work permits in Turkey?',
    answer: 'İkamet izni başvuruları Göç İdaresi Başkanlığı’na, çalışma izni başvuruları ise Çalışma ve Sosyal Güvenlik Bakanlığı’na yapılır. Başvuru türüne (kısa dönem, aile, öğrenci, uzun dönem) göre pasaport geçerlilik süresi, sağlık sigortası, adres kaydı ve maddi yeterlilik şartlarının eksiksiz karşılanması gerekir. Ret kararlarına karşı kanunda öngörülen itiraz ve dava sürelerine (ikamet izninde kural olarak 60 gün) dikkat edilmelidir.',
    answerEn: 'Residence permit applications are made to the Presidency of Migration Management and work permit applications to the Ministry of Labour and Social Security. Depending on the type of permit (short-term, family, student, long-term), requirements such as passport validity, health insurance, address registration and sufficient means must be fully met. The objection and filing deadlines against refusals set by law (generally 60 days for residence permits) must be observed.',
  },
  {
    area: YABANCILAR,
    question: 'Türk vatandaşlığı kazanma yolları nelerdir, başvuru reddedilirse ne yapılır?',
    questionEn: 'How can Turkish citizenship be acquired, and what can be done if the application is refused?',
    answer: 'Türk vatandaşlığı doğumla, genel yolla (beş yıl kesintisiz ikamet), evlilik yoluyla (en az üç yıllık evlilik) veya istisnai yolla (belirlenen tutarda taşınmaz edinimi, sermaye yatırımı ya da istihdam oluşturma gibi) kazanılabilir. Başvurunun reddedilmesi hâlinde ret gerekçesinin hukuka uygunluğu incelenerek tebliğden itibaren 60 gün içinde idare mahkemesinde iptal davası açılabilir.',
    answerEn: 'Turkish citizenship can be acquired by birth, by the general route (five years of uninterrupted residence), through marriage (at least three years of marriage) or exceptionally, for example by acquiring property of a set value, investing capital or creating jobs. If the application is refused, the lawfulness of the grounds can be examined and an action for annulment filed at the administrative court within 60 days of service.',
  },
  {
    area: YABANCILAR,
    question: 'Yurt dışında alınan boşanma kararının Türkiye’de geçerli olması için dava açmak şart mıdır?',
    questionEn: 'Is a court case required for a foreign divorce to be valid in Turkey?',
    answer: 'Yabancı mahkemenin boşanma kararının yalnızca nüfus kütüğüne işlenmesi isteniyorsa, tarafların birlikte (veya vekilleri aracılığıyla) nüfus müdürlüğüne ya da konsolosluğa başvurmasıyla idari yoldan tescil yapılabilir. Ancak taraflardan biri iş birliği yapmıyorsa veya karar nafaka, velayet, tazminat gibi icrası gereken hükümler içeriyorsa Türkiye’de tanıma ve tenfiz davası açılması gerekir.',
    answerEn: 'If only registration of the foreign divorce in the civil registry is sought, it can be done administratively by both parties applying together (or through their representatives) to the civil registry office or a consulate. However, if one party does not cooperate, or the decision contains provisions requiring enforcement such as maintenance, custody or compensation, an action for recognition and enforcement must be filed in Turkey.',
  },
  {
    area: YABANCILAR,
    question: 'Yabancıların Türkiye’de taşınmaz edinmesi ve miras hakları hangi kurallara tabidir?',
    questionEn: 'What rules apply to foreigners acquiring property and inheriting in Turkey?',
    answer: 'Yabancı gerçek kişiler, askerî yasak bölgeler ve yüzölçümü sınırları gibi yasal kısıtlamalara uymak kaydıyla Türkiye’de taşınmaz edinebilir. Milletlerarası Özel Hukuk ve Usul Hukuku Hakkında Kanun uyarınca Türkiye’deki taşınmazlara ilişkin miras uyuşmazlıklarında Türk hukuku uygulanır ve yabancı mirasçıların hakları Türk mahkemelerince korunur.',
    answerEn: 'Foreign individuals can acquire property in Turkey subject to statutory restrictions such as military zones and area limits. Under the Law on International Private and Procedural Law, inheritance disputes concerning property located in Turkey are governed by Turkish law, and the rights of foreign heirs are protected by Turkish courts.',
  },
  {
    area: YABANCILAR,
    question: 'Yabancı yatırımcılar Türkiye’de şirket kurabilir mi? Yabancı mahkeme ve hakem kararları Türkiye’de uygulanabilir mi?',
    questionEn: 'Can foreign investors set up companies in Turkey? Can foreign court and arbitral awards be enforced in Turkey?',
    answer: 'Evet. Doğrudan Yabancı Yatırımlar Kanunu uyarınca yabancı gerçek ve tüzel kişiler, yerli yatırımcılarla eşit haklarla Türkiye’de şirket kurabilir veya mevcut şirketlere ortak olabilir. Yurt dışında verilmiş mahkeme kararlarının veya uluslararası hakem kararlarının Türkiye’de icra edilebilmesi için ise Milletlerarası Özel Hukuk ve Usul Hukuku Hakkında Kanun ve New York Sözleşmesi çerçevesinde Türk mahkemelerinden tenfiz kararı alınması gerekir.',
    answerEn: 'Yes. Under the Foreign Direct Investment Law, foreign individuals and companies can set up companies in Turkey or become shareholders in existing ones on equal terms with domestic investors. For foreign court judgments or international arbitral awards to be enforced in Turkey, an enforcement decision must be obtained from the Turkish courts under the Law on International Private and Procedural Law and the New York Convention.',
  },

  // ---------------------------------------------------------------- Kişiler Hukuku
  {
    area: KISILER,
    question: 'İsim, soyisim veya yaş değişikliği davası hangi şartlarda açılabilir?',
    questionEn: 'Under what conditions can a name, surname or age correction case be filed?',
    answer: 'Türk Medeni Kanunu’nun 27. maddesi uyarınca adın veya soyadın değiştirilmesi için haklı bir sebep (kişinin çevresinde başka bir isimle tanınması, ismin alay konusu olması, telaffuz güçlüğü vb.) bulunması gerekir. Yaş düzeltme davasında ise kişinin dış görünümünün ve kemik yaşının (adli tıp raporuyla) nüfus kaydıyla açıkça çelişmesi gibi somut deliller aranır.',
    answerEn: 'Under Article 27 of the Turkish Civil Code, changing a first name or surname requires a just cause, such as the person being known by a different name, the name being a source of ridicule, or difficulty in pronunciation. In age correction cases, concrete evidence is required, such as the person’s appearance and bone age (established by a forensic report) clearly contradicting the civil registry.',
  },
  {
    area: KISILER,
    question: 'İnternette veya basında kişilik hakkıma saldırı olduğunda ne yapabilirim?',
    questionEn: 'What can I do if my personality rights are violated online or in the press?',
    answer: 'Onur, şeref, saygınlık veya özel hayatı ihlal eden içeriklere karşı saldırının tespiti, önlenmesi ve durdurulması ile maddi ve manevi tazminat davaları açılabilir. Ayrıca güncelliğini yitirmiş ve kamu yararı taşımayan haber veya arama motoru kayıtları için unutulma hakkı çerçevesinde erişimin engellenmesi, içeriğin kaldırılması veya arama sonuçlarından çıkarılması istenebilir.',
    answerEn: 'Against content that violates honour, dignity, reputation or private life, actions can be filed to establish, prevent and stop the violation and to claim material and moral damages. In addition, for outdated news or search engine results that no longer serve the public interest, access blocking, removal or de-indexing can be requested under the right to be forgotten.',
  },
  {
    area: KISILER,
    question: 'Vasi tayini hangi durumlarda istenir ve süreç nasıl işler?',
    questionEn: 'When is a guardian appointed, and how does the process work?',
    answer: 'Akıl hastalığı veya akıl zayıflığı, savurganlık, alkol veya madde bağımlılığı, kötü yaşam tarzı, bir yıl veya daha uzun süreli hapis cezası ya da yaşlılık ve engellilik gibi sebeplerle kendi işlerini yönetemeyen ergin kişilerin korunması için sulh hukuk mahkemesinden kısıtlama ve vasi tayini istenebilir. Mahkeme, gerektiğinde sağlık kurulu raporu alarak uygun bir yakını veya üçüncü bir kişiyi vasi olarak atar.',
    answerEn: 'To protect adults who cannot manage their own affairs because of mental illness or weakness, prodigality, alcohol or substance addiction, a disreputable way of life, a prison sentence of one year or more, or old age and disability, the civil court of peace can be asked to place them under guardianship and appoint a guardian. Where necessary after obtaining a medical board report, the court appoints a suitable relative or a third person as guardian.',
  },
  {
    area: KISILER,
    question: 'Gaiplik kararı nedir ve hangi durumlarda verilir?',
    questionEn: 'What is a declaration of absence, and when is it made?',
    answer: 'Bir kimse ölüm tehlikesi içinde kaybolmuşsa (en az bir yıl geçmiş olması) veya kendisinden uzun süredir (en az beş yıl) haber alınamıyor ve ölümü çok muhtemel görünüyorsa, bu ölüme bağlı hakları olan kişiler mahkemeden gaiplik kararı verilmesini isteyebilir. Gaiplik kararıyla birlikte kişinin malvarlığı belirli güvenceler karşılığında mirasçılara geçebilir.',
    answerEn: 'If a person disappeared in life-threatening circumstances (at least one year ago) or has not been heard of for a long time (at least five years) and their death seems very likely, those whose rights depend on that death can ask the court to declare the person absent. Following the declaration, the person’s assets can pass to the heirs against certain guarantees.',
  },
  {
    area: KISILER,
    question: 'Dernek ve vakıf kuruluşunda ve genel kurul kararlarına karşı hangi davalar açılabilir?',
    questionEn: 'Which actions are available when setting up associations and foundations, and against general assembly resolutions?',
    answer: 'Dernek tüzüğü veya vakıf senedinin hazırlanması, organ seçimleri ve mevzuata uyum süreçlerinin yanı sıra, kanuna veya tüzüğe aykırı dernek genel kurul kararlarına karşı iptal davası açılabilir. Toplantıda bulunup karara katılmayan üyeler karar tarihinden itibaren bir ay, toplantıda bulunmayan üyeler ise kararı öğrendikleri tarihten itibaren bir ay ve her hâlde karar tarihinden itibaren üç ay içinde dava açabilir.',
    answerEn: 'Besides drafting association statutes or foundation charters, electing bodies and ensuring compliance, an action for annulment can be filed against association general assembly resolutions that breach the law or the statutes. Members who attended but did not agree can sue within one month of the resolution; members who did not attend, within one month of learning of it and in any event within three months of the resolution.',
  },

  // ---------------------------------------------------------------- Kat Mülkiyeti Hukuku
  {
    area: KAT,
    question: 'Apartman ve site yönetiminden doğan uyuşmazlıklarda arabuluculuk zorunlu mudur?',
    questionEn: 'Is mediation mandatory in disputes over apartment and complex management?',
    answer: 'Evet. 6325 sayılı Kanun’un 18/B maddesi uyarınca 634 sayılı Kat Mülkiyeti Kanunu’ndan kaynaklanan uyuşmazlıklarda (aidat, ortak alana müdahale, kurul kararının iptali, yönetici sorumluluğu vb.) sulh hukuk mahkemesinde dava açılmadan önce arabulucuya başvurulması zorunlu dava şartıdır. Arabuluculuk tamamlanmadan açılan davalar usulden reddedilir.',
    answerEn: 'Yes. Under Article 18/B of Law No. 6325, in disputes arising from the Condominium Law No. 634 (maintenance fees, interference with common areas, annulment of assembly resolutions, manager liability, etc.), applying to a mediator is a mandatory precondition before filing a case at the civil court of peace. Cases filed before mediation is completed are dismissed on procedural grounds.',
  },
  {
    area: KAT,
    question: 'Kat malikleri kurulu kararının iptali davası hangi sürede açılır?',
    questionEn: 'Within what period must an action to annul an owners’ assembly resolution be filed?',
    answer: 'Kanuna veya yönetim planına aykırı kat malikleri kurulu kararlarına karşı; toplantıya katılıp aykırı oy kullanan malikler karar tarihinden itibaren bir ay, toplantıya katılmayan malikler ise kararı öğrendikleri tarihten itibaren bir ay ve her hâlde karar tarihinden itibaren altı ay içinde (arabuluculuktan sonra) iptal davası açabilir. Yok veya kesin hükümsüz kararlarda bu süreler aranmaz.',
    answerEn: 'Against owners’ assembly resolutions that breach the law or the management plan, owners who attended and voted against can file an action for annulment (after mediation) within one month of the resolution; owners who did not attend, within one month of learning of it and in any event within six months of the resolution. These limits do not apply to resolutions that are non-existent or absolutely void.',
  },
  {
    area: KAT,
    question: 'Ortak gider ve aidat borcunu ödemeyen kat malikine veya kiracıya karşı ne yapılabilir?',
    questionEn: 'What can be done against an owner or tenant who does not pay shared costs and maintenance fees?',
    answer: 'Aidat veya avans borcunu ödemeyen kat maliki hakkında yönetici veya diğer kat malikleri icra takibi başlatabilir ya da dava açabilir; geciken her ay için aylık yüzde beş gecikme tazminatı istenebilir. Bağımsız bölümde kiracı oturuyorsa kiracı, ödemekle yükümlü olduğu kira bedeliyle sınırlı olmak üzere kat malikiyle birlikte sorumludur.',
    answerEn: 'The manager or other owners can start enforcement proceedings or sue an owner who does not pay maintenance fees or advances, and late-payment compensation of five per cent per month can be claimed. If a tenant lives in the unit, the tenant is jointly liable with the owner, up to the amount of rent the tenant owes.',
  },
  {
    area: KAT,
    question: 'Arsa payının düzeltilmesi ve yönetim planının değiştirilmesi nasıl yapılır?',
    questionEn: 'How are land shares corrected and the management plan amended?',
    answer: 'Bağımsız bölümlere ayrılan arsa payları, kat irtifakı veya kat mülkiyetinin kurulduğu tarihteki değerleriyle orantılı değilse her kat maliki arsa payının düzeltilmesi davası açabilir. Bütün kat maliklerini bağlayan yönetim planının değiştirilmesi için ise kat maliklerinin beşte dördünün oyu gerekir.',
    answerEn: 'If the land shares allocated to the units are not proportionate to their values at the time the construction servitude or condominium was established, any owner can file an action to correct them. Amending the management plan, which binds all owners, requires the votes of four-fifths of the owners.',
  },
  {
    area: KAT,
    question: 'Ortak alana müdahale edilmesi veya yöneticinin görevini ihmal etmesi hâlinde hâkimin müdahalesi istenebilir mi?',
    questionEn: 'Can the court intervene if common areas are interfered with or the manager neglects their duties?',
    answer: 'Evet. Ortak alanlara (bahçe, koridor, otopark, çatı vb.) izinsiz el atılması veya bir bağımsız bölümün yönetim planındaki kullanım amacına aykırı kullanılması hâlinde hâkimin müdahalesi ve eski hâle getirme istenebilir. Ayrıca kat malikleri yönetici seçemezse veya yönetici görevini ihmal ederse, herhangi bir kat malikinin başvurusu üzerine sulh hukuk mahkemesi yönetici atayabilir veya yöneticiyi değiştirebilir.',
    answerEn: 'Yes. If common areas (garden, corridor, car park, roof, etc.) are taken over without permission, or a unit is used contrary to the purpose set in the management plan, court intervention and restoration can be requested. In addition, if the owners cannot elect a manager, or the manager neglects their duties, the civil court of peace can appoint or replace the manager at the request of any owner.',
  },

  // ---------------------------------------------------------------- Kira Hukuku
  {
    area: KIRA,
    question: 'Kira uyuşmazlıklarında dava açmadan önce arabuluculuk zorunlu mudur? İstisnaları nelerdir?',
    questionEn: 'Is mediation mandatory before filing a tenancy case? What are the exceptions?',
    answer: 'Evet. 6325 sayılı Kanun’un 18/B maddesi uyarınca kira tespiti, kira uyarlama, ihtiyaç veya on yıllık uzama nedeniyle tahliye, depozito iadesi ve kira alacağı davalarında dava açılmadan önce arabulucuya başvurulması zorunlu dava şartıdır. İcra ve İflas Kanunu’na göre ilamsız icra yoluyla tahliye (kiranın ödenmemesi veya tahliye taahhüdüne dayalı icra takibi) ile ihtiyati tedbir talepleri bu zorunluluğun dışındadır.',
    answerEn: 'Yes. Under Article 18/B of Law No. 6325, applying to a mediator is a mandatory precondition before filing rent determination, rent adjustment, eviction for need or after the ten-year extension, deposit refund and rent arrears cases. Eviction through enforcement proceedings without a court judgment under the Enforcement and Bankruptcy Law (for unpaid rent or based on an eviction undertaking) and requests for interim injunctions are exempt.',
  },
  {
    area: KIRA,
    question: 'Konut ve iş yeri kiralarında yıllık artış oranı nasıl belirlenir? Yüzde 25 sınırı hâlâ geçerli mi?',
    questionEn: 'How is the annual rent increase determined for homes and business premises? Does the 25 per cent cap still apply?',
    answer: 'Konut kiralarına uygulanan geçici yüzde 25 artış sınırı Temmuz 2024 itibarıyla sona ermiştir. Hem konut hem çatılı iş yeri kiralarında yenilenen kira dönemi için yasal üst sınır, Türk Borçlar Kanunu’nun 344. maddesi uyarınca TÜİK’in açıkladığı bir önceki kira yılına ait TÜFE on iki aylık ortalama değişim oranıdır. Sözleşmede daha yüksek bir artış kararlaştırılmış olsa bile aşan kısım geçersizdir.',
    answerEn: 'The temporary 25 per cent cap on residential rent increases ended in July 2024. For both residential and roofed business premises, the legal ceiling for a renewed lease year under Article 344 of the Turkish Code of Obligations is the twelve-month average change in the consumer price index (CPI) for the previous lease year, as announced by TurkStat. Even if the contract provides for a higher increase, the excess is invalid.',
  },
  {
    area: KIRA,
    question: 'Kira tespit davası ne zaman açılabilir, beş yıl kuralı nasıl işler?',
    questionEn: 'When can a rent determination case be filed, and how does the five-year rule work?',
    answer: 'Beş yıldan uzun süreli veya beş yıldan sonra yenilenen kira sözleşmelerinde yeni kira bedeli, TÜFE sınırına bağlı kalınmaksızın emsal kira bedelleri ve hakkaniyet ölçüsünde mahkemece belirlenebilir. Belirlenecek bedelin yeni kira döneminin başından itibaren geçerli olması için davanın yeni dönemin başlangıcından en geç 30 gün önce açılması veya aynı süre içinde kiracıya yazılı bildirimde bulunulmuş olması gerekir.',
    answerEn: 'For leases longer than five years, or renewed after five years, the court can set the new rent according to comparable rents and fairness, without being bound by the CPI ceiling. For the new rent to apply from the start of the new lease year, the case must be filed at least 30 days before the new year begins, or the tenant must be notified in writing within the same period.',
  },
  {
    area: KIRA,
    question: 'Yazılı tahliye taahhüdü hangi şartlarda geçerlidir ve nasıl uygulanır?',
    questionEn: 'When is a written eviction undertaking valid, and how is it enforced?',
    answer: 'Türk Borçlar Kanunu’nun 352/1. maddesi gereğince tahliye taahhüdünün geçerli olması için yazılı olması ve kiracı tarafından imzalanması, kiralananın tesliminden sonra (sözleşme günü baskı altında olmaksızın) verilmesi ve belirli bir tahliye tarihi içermesi gerekir. Kiracı taahhüt ettiği tarihte taşınmazı boşaltmazsa kiraya veren, bu tarihten itibaren bir ay içinde icra takibi başlatarak veya (arabuluculuktan sonra) tahliye davası açarak tahliye isteyebilir.',
    answerEn: 'Under Article 352/1 of the Turkish Code of Obligations, an eviction undertaking is valid if it is in writing and signed by the tenant, given after the property was handed over (not under pressure on the day the lease was signed) and contains a specific eviction date. If the tenant does not vacate on that date, the landlord can seek eviction within one month by starting enforcement proceedings or (after mediation) filing an eviction case.',
  },
  {
    area: KIRA,
    question: 'Ev sahibinin ihtiyacı nedeniyle tahliye davası ve yeniden kiralama yasağı nasıl işler?',
    questionEn: 'How do eviction for the landlord’s need and the ban on re-letting work?',
    answer: 'Kiraya veren; kendisinin, eşinin, altsoyunun, üstsoyunun veya kanunen bakmakla yükümlü olduğu kişilerin konut ya da iş yeri ihtiyacı nedeniyle (arabuluculuktan sonra) tahliye davası açabilir; ihtiyacın gerçek, samimi ve zorunlu olması gerekir. İhtiyaç nedeniyle boşaltılan taşınmaz, haklı bir sebep olmadıkça üç yıl boyunca eski kiracıdan başkasına kiralanamaz; aksi hâlde kiraya veren eski kiracıya son kira yılında ödenen bir yıllık kira bedelinden az olmamak üzere tazminat öder.',
    answerEn: 'The landlord can file an eviction case (after mediation) on the ground that they, their spouse, descendants, ascendants or dependants need the property as a home or workplace; the need must be real, genuine and compelling. A property vacated for this reason cannot be let to anyone other than the former tenant for three years without a valid reason; otherwise the landlord must pay the former tenant compensation of at least one year’s rent at the last year’s rate.',
  },
  {
    area: KIRA,
    question: 'On yıllık uzama süresi sonunda kiracı gerekçe gösterilmeden tahliye edilebilir mi?',
    questionEn: 'Can a tenant be evicted without reason after the ten-year extension period?',
    answer: 'Evet. Türk Borçlar Kanunu’nun 347. maddesi uyarınca konut ve çatılı iş yeri kiralarında on yıllık uzama süresi dolduktan sonra kiraya veren, bu süreyi izleyen her uzama yılının bitiminden en az üç ay önce bildirimde bulunmak şartıyla herhangi bir gerekçe göstermeden sözleşmeyi sona erdirebilir ve (arabuluculuktan sonra) tahliye davası açabilir.',
    answerEn: 'Yes. Under Article 347 of the Turkish Code of Obligations, for residential and roofed business premises, once the ten-year extension period has expired, the landlord can end the lease without giving any reason by notifying the tenant at least three months before the end of any following extension year, and can then file an eviction case (after mediation).',
  },
  {
    area: KIRA,
    question: 'Kira bedelinin ödenmemesi veya geç ödenmesi hâlinde tahliye süreci nasıldır?',
    questionEn: 'What is the eviction process for unpaid or late rent?',
    answer: 'Kirayı ödemeyen kiracıya icra dairesi aracılığıyla tahliye talepli ödeme emri gönderilir; kiracı 30 gün içinde borcu ödemezse icra mahkemesinden tahliye istenebilir. Ayrıca kiracı kirayı geç ödeyerek bir kira yılı içinde iki haklı yazılı ihtara sebep olursa, kiraya veren o kira yılının bitiminden itibaren bir ay içinde (arabuluculuktan sonra) tahliye davası açabilir.',
    answerEn: 'A tenant who does not pay rent is sent a payment order with an eviction request through the enforcement office; if the debt is not paid within 30 days, eviction can be requested from the enforcement court. In addition, if the tenant pays late and gives rise to two justified written warnings within one lease year, the landlord can file an eviction case (after mediation) within one month of the end of that lease year.',
  },
  {
    area: KIRA,
    question: 'Kiracılı evi satın alan yeni malikin tahliye hakkı ve depozito iadesi nasıl düzenlenmiştir?',
    questionEn: 'What eviction rights does a new owner of a tenanted property have, and how is the deposit returned?',
    answer: 'Kiralananı sonradan edinen yeni malik, kendisinin veya yakınlarının zorunlu ihtiyacı varsa edinme tarihinden itibaren bir ay içinde durumu kiracıya yazılı olarak bildirmek şartıyla altı ay sonra tahliye davası açabilir. Depozito (güvence bedeli) ise konut ve çatılı iş yerlerinde en fazla üç aylık kira bedeli kadar olabilir; kiracı taşınmazı sözleşmeye uygun teslim ettiğinde, olağan kullanımdan doğan yıpranmalar gerekçe gösterilerek depozitodan kesinti yapılamaz.',
    answerEn: 'A new owner who needs the property for themselves or their relatives can file an eviction case six months after acquiring it, provided they notify the tenant in writing within one month of the acquisition. The deposit for residential and roofed business premises may not exceed three months’ rent; when the tenant returns the property in line with the contract, no deduction can be made for ordinary wear and tear.',
  },

  // ---------------------------------------------------------------- Bilişim Hukuku ve KVKK
  {
    area: BILISIM,
    question: 'Sosyal medya veya internet üzerinden işlenen hakaret, tehdit ve dolandırıcılıkta deliller nasıl korunmalıdır?',
    questionEn: 'How should evidence of online insults, threats and fraud be preserved?',
    answer: 'Dijital içerikler kısa sürede silinebildiğinden, yalnızca ekran görüntüsü almak çoğu zaman tek başına yeterli görülmez. İlgili paylaşımların adresleriyle birlikte Türkiye Noterler Birliği’nin e-Tespit sistemi üzerinden kayıt altına alınması, yazışmaların ve banka dekontlarının saklanması ve vakit kaybetmeden Cumhuriyet başsavcılığına başvurulması ispat gücünü artırır.',
    answerEn: 'Because digital content can be deleted quickly, a screenshot alone is often not considered sufficient. Recording the posts together with their addresses through the e-Tespit system of the Union of Turkish Notaries, keeping messages and bank receipts, and applying to the public prosecutor without delay strengthen the evidence.',
  },
  {
    area: BILISIM,
    question: 'İnternet sitelerinden veya arama motorlarından içerik kaldırma ve erişim engeli nasıl sağlanır?',
    questionEn: 'How can content be removed from websites or search engines, and access blocked?',
    answer: 'Kişilik haklarını, özel hayatın gizliliğini veya telif haklarını ihlal eden içerikler için önce içerik veya yer sağlayıcıya bildirimde bulunulabilir. Sonuç alınamazsa 5651 sayılı Kanun ve Türk Medeni Kanunu hükümleri çerçevesinde sulh ceza hâkimliğinden veya hukuk mahkemesinden içeriğin kaldırılması, erişimin engellenmesi ya da arama sonuçlarından çıkarılması istenebilir.',
    answerEn: 'For content that violates personality rights, privacy or copyright, a notice can first be sent to the content or hosting provider. If that fails, removal of the content, access blocking or de-indexing can be requested from the criminal judgeship of peace or a civil court under Law No. 5651 and the Turkish Civil Code.',
  },
  {
    area: BILISIM,
    question: 'Şirketler ve işletmeler için KVKK uyum süreci neden zorunludur?',
    questionEn: 'Why is KVKK (data protection) compliance mandatory for companies and businesses?',
    answer: '6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca çalışan, müşteri veya ziyaretçi verisi işleyen her veri sorumlusu; aydınlatma metinlerini hazırlamak, gerektiğinde açık rıza almak, kişisel veri işleme envanteri ile saklama ve imha politikası oluşturmak ve kanuni eşikleri aşıyorsa VERBİS kaydını yaptırmakla yükümlüdür. Bu yükümlülüklere aykırılık hâlinde Kişisel Verileri Koruma Kurulu yüksek tutarlı idari para cezaları uygulayabilir.',
    answerEn: 'Under the Personal Data Protection Law No. 6698, every data controller processing employee, customer or visitor data must prepare privacy notices, obtain explicit consent where required, create a data processing inventory and a retention and destruction policy, and register with VERBIS if it exceeds the statutory thresholds. The Personal Data Protection Board can impose substantial administrative fines for breaches of these obligations.',
  },
  {
    area: BILISIM,
    question: 'Bir şirkette veri ihlali (siber saldırı veya veri sızıntısı) yaşandığında hangi adımlar atılmalıdır?',
    questionEn: 'What steps should a company take after a data breach (cyber attack or data leak)?',
    answer: 'Kişisel verilerin yetkisiz kişilerce ele geçirildiği anlaşılırsa veri sorumlusu, durumu öğrendiği tarihten itibaren gecikmeksizin ve kural olarak 72 saat içinde Kişisel Verileri Koruma Kurulu’na bildirmek ve etkilenen kişileri bilgilendirmek zorundadır. Aynı zamanda teknik kayıtların (log) korunması ve gerekirse savcılığa başvurulması gerekir.',
    answerEn: 'If personal data is found to have been obtained by unauthorised persons, the data controller must notify the Personal Data Protection Board without delay, and as a rule within 72 hours of learning of it, and inform the people affected. At the same time, technical logs must be preserved and, where necessary, a complaint made to the prosecutor.',
  },
  {
    area: BILISIM,
    question: 'E-ticaret siteleri ve dijital platformların uyması gereken temel kurallar nelerdir?',
    questionEn: 'What are the main rules e-commerce sites and digital platforms must follow?',
    answer: 'E-ticaret yapan işletmeler; 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun kapsamında ETBİS kaydı, ticari elektronik ileti (İYS) izinleri, ön bilgilendirme formu, mesafeli satış sözleşmesi, çerez politikası ve KVKK aydınlatma metinlerini güncel mevzuata uygun biçimde sitede bulundurmakla yükümlüdür.',
    answerEn: 'Businesses selling online must, under the Law on the Regulation of Electronic Commerce No. 6563, have ETBİS registration and commercial electronic message (İYS) consents, and keep a pre-contract information form, a distance sales contract, a cookie policy and KVKK privacy notices on their site in line with current legislation.',
  },

  // ---------------------------------------------------------------- Fikri ve Sınai Mülkiyet Hukuku
  {
    area: FIKRI,
    question: 'Marka tescili neden önemlidir ve koruma süresi ne kadardır?',
    questionEn: 'Why is trademark registration important, and how long does protection last?',
    answer: '6769 sayılı Sınai Mülkiyet Kanunu uyarınca marka üzerindeki münhasır hak ve etkin hukuki koruma kural olarak tescille kazanılır. Türk Patent ve Marka Kurumu’nda (TÜRKPATENT) tescil edilen marka, başvuru tarihinden itibaren on yıl korunur ve onar yıllık dönemlerle süresiz olarak yenilenebilir. Tescilsiz kullanım, markanın başkası adına tescil edilmesi ve hak kaybı riskini doğurur.',
    answerEn: 'Under the Industrial Property Code No. 6769, the exclusive right in a trademark and effective legal protection are, as a rule, acquired through registration. A trademark registered with the Turkish Patent and Trademark Office (TÜRKPATENT) is protected for ten years from the application date and can be renewed indefinitely for further ten-year periods. Using a mark without registering it creates the risk of someone else registering it and of losing rights.',
  },
  {
    area: FIKRI,
    question: 'Markama çok benzeyen bir başvuruya nasıl itiraz edebilirim?',
    questionEn: 'How can I oppose an application that is very similar to my trademark?',
    answer: 'Resmî Marka Bülteni’nde yayımlanan benzer marka başvurularına karşı, yayım tarihinden itibaren iki ay içinde TÜRKPATENT’e yazılı itirazda bulunulabilir. İtirazın reddi hâlinde Yeniden İnceleme ve Değerlendirme Kurulu’na (YİDK) itiraz edilebilir; YİDK kararına karşı ise tebliğden itibaren iki ay içinde Ankara Fikrî ve Sınai Haklar Hukuk Mahkemesi’nde iptal davası açılabilir.',
    answerEn: 'A written opposition can be filed with TÜRKPATENT within two months of the publication of a similar application in the Official Trademark Bulletin. If the opposition is rejected, an appeal can be made to the Re-examination and Evaluation Board (YİDK); against the Board’s decision, an action for annulment can be filed at the Ankara Intellectual and Industrial Property Rights Court within two months of service.',
  },
  {
    area: FIKRI,
    question: 'Marka, patent veya tasarım hakkıma tecavüz edilirse (taklit ürün) hangi yollar izlenir?',
    questionEn: 'What can be done if my trademark, patent or design is infringed (counterfeit goods)?',
    answer: 'Tescilli marka, patent veya tasarımın izinsiz kullanılması hâlinde hak sahibi; mahkemeden delil tespiti ve ihtiyati tedbir (ürünlere el konulması, üretim ve satışın durdurulması) isteyebilir, tecavüzün tespiti ve önlenmesi ile maddi, manevi ve itibar tazminatı davaları açabilir. Marka hakkına tecavüz ayrıca suç oluşturduğundan şikâyet yoluyla ceza soruşturması da başlatılabilir.',
    answerEn: 'If a registered trademark, patent or design is used without permission, the right holder can ask the court for evidence preservation and interim injunctions (seizure of goods, stopping production and sale), and file actions to establish and prevent the infringement and claim material, moral and reputational damages. Trademark infringement is also a criminal offence, so a criminal investigation can be started by complaint.',
  },
  {
    area: FIKRI,
    question: 'Yazılım, fotoğraf, video, müzik veya metin gibi eserlerin telif hakkı nasıl korunur?',
    questionEn: 'How is copyright in works such as software, photographs, videos, music or texts protected?',
    answer: '5846 sayılı Fikir ve Sanat Eserleri Kanunu kapsamında telif hakkı, eserin yaratılmasıyla birlikte tescile gerek olmaksızın kendiliğinden doğar. Ancak izinsiz kullanım hâlinde eser sahipliğini kolayca ispatlayabilmek için noter onayı, zaman damgası veya Kültür ve Turizm Bakanlığı’nda isteğe bağlı kayıt yaptırılması uygulamada önemli kolaylık sağlar.',
    answerEn: 'Under the Law on Intellectual and Artistic Works No. 5846, copyright arises automatically when a work is created, without any registration. However, to prove authorship easily in case of unauthorised use, notarial certification, a time stamp or optional registration with the Ministry of Culture and Tourism is of great practical help.',
  },
  {
    area: FIKRI,
    question: 'Marka ve patent devir veya lisans sözleşmelerinde nelere dikkat edilmelidir?',
    questionEn: 'What should be considered in trademark and patent assignment or licence agreements?',
    answer: 'Marka, patent ve tasarım devir sözleşmeleri yazılı yapılmalı ve imzalar noterce onaylanmalıdır. Lisans sözleşmelerinde ise lisansın münhasır (inhisari) olup olmadığı, coğrafi kapsamı, süresi ve kalite denetimi açıkça düzenlenmeli; işlemin üçüncü kişilere karşı ileri sürülebilmesi için TÜRKPATENT siciline kaydettirilmesi gerekir.',
    answerEn: 'Assignments of trademarks, patents and designs must be made in writing with notarised signatures. Licence agreements should clearly set out whether the licence is exclusive, its territory, duration and quality control, and the transaction must be recorded in the TÜRKPATENT register to be enforceable against third parties.',
  },

  // ---------------------------------------------------------------- Sağlık ve Tıp Hukuku
  {
    area: SAGLIK,
    question: 'Tıbbi uygulama hatası (malpraktis) ile komplikasyon arasındaki fark nedir?',
    questionEn: 'What is the difference between medical malpractice and a complication?',
    answer: 'Malpraktis, hekimin veya sağlık personelinin tıp biliminin kabul görmüş standartlarına aykırı davranması, teşhis veya tedavide bilgisizlik, deneyimsizlik ya da özensizlik göstermesi sonucu hastanın zarar görmesidir ve hukuki ve cezai sorumluluk doğurur. Komplikasyon ise tıbbi standartlara tam uyulmasına rağmen müdahalenin doğası gereği ortaya çıkabilen ve önlenemeyen istenmeyen sonuçtur; ancak komplikasyonun zamanında fark edilip doğru yönetilmemesi de sorumluluk doğurabilir.',
    answerEn: 'Malpractice is harm to a patient caused by a doctor or healthcare worker acting contrary to accepted medical standards, or showing lack of knowledge, experience or care in diagnosis or treatment; it gives rise to civil and criminal liability. A complication is an unwanted outcome that can arise from the nature of the intervention and cannot be prevented even when medical standards are fully followed; however, failing to recognise and manage a complication in time can also give rise to liability.',
  },
  {
    area: SAGLIK,
    question: 'Özel hastanede veya devlet hastanesinde yaşanan tıbbi hatalarda dava hangi mahkemede açılır?',
    questionEn: 'Which court hears cases over medical errors in private and state hospitals?',
    answer: 'Özel hastaneler ve serbest çalışan hekimler aleyhine açılacak tazminat davaları kural olarak, zorunlu arabuluculuk aşaması tamamlandıktan sonra tüketici mahkemesinde görülür. Devlet hastaneleri ve kamu üniversite hastanelerindeki tıbbi hatalar ise idarenin hizmet kusuru kapsamında değerlendirildiğinden, önce ilgili idareye yazılı başvuru yapılması ve ardından idare mahkemesinde tam yargı davası açılması gerekir.',
    answerEn: 'Compensation claims against private hospitals and self-employed doctors are generally heard by the consumer court after mandatory mediation. Medical errors in state and public university hospitals are treated as a service fault of the administration, so a written application must first be made to the administration concerned, followed by a full remedy action at the administrative court.',
  },
  {
    area: SAGLIK,
    question: 'Aydınlatılmış onam nedir ve hukuki sorumluluğu nasıl etkiler?',
    questionEn: 'What is informed consent, and how does it affect liability?',
    answer: 'Acil durumlar dışında her tıbbi müdahaleden önce hastanın tanısı, uygulanacak tedavi, olası riskler, komplikasyonlar ve alternatif seçenekler hakkında anlayabileceği bir dille bilgilendirilmesi ve serbest iradesiyle onay vermesi gerekir. Hastaya yalnızca matbu bir formun imzalatılması yeterli aydınlatma sayılmayabilir; aydınlatma yükümlülüğünün ihlali tek başına tazminat sorumluluğu doğurabilir.',
    answerEn: 'Except in emergencies, before any medical intervention the patient must be informed, in language they can understand, about the diagnosis, the proposed treatment, possible risks, complications and alternatives, and must give consent freely. Simply having the patient sign a standard form may not count as adequate information; breach of the duty to inform can on its own give rise to liability for damages.',
  },
  {
    area: SAGLIK,
    question: 'Estetik operasyonlarda ve diş tedavilerinde hukuki sorumluluk neden farklıdır?',
    questionEn: 'Why is liability different for cosmetic surgery and dental treatment?',
    answer: 'Tedavi amaçlı tıbbi müdahaleler vekâlet sözleşmesi hükümlerine tabidir; hekim belirli bir sonucu değil, özenli çalışmayı üstlenir. Buna karşılık Yargıtay içtihatlarına göre yalnızca güzelleşme amacı taşıyan estetik operasyonlar ve bazı protez ve implant uygulamaları eser sözleşmesi niteliğinde kabul edilir; bu nedenle hekim, tıbbi sınırlar içinde kararlaştırılan sonucu gerçekleştirmekle yükümlü tutulur.',
    answerEn: 'Medical interventions for treatment are governed by the rules on mandate: the doctor undertakes to act with due care, not to achieve a specific result. By contrast, according to Court of Cassation case law, purely cosmetic operations and certain prosthesis and implant treatments are treated as contracts for work, so the doctor is held responsible for achieving the agreed result within medical limits.',
  },
  {
    area: SAGLIK,
    question: 'Malpraktis kaynaklı tazminat davalarında zamanaşımı süresi ne kadardır?',
    questionEn: 'What is the limitation period for malpractice compensation claims?',
    answer: 'Özel hastane ve hekimlere karşı sözleşmeye dayalı davalarda zamanaşımı kural olarak beş yıldır; haksız fiile dayalı taleplerde ise öğrenmeden itibaren iki yıl ve her hâlde on yıldır. Devlet hastanelerine karşı ise fiilin ve zararın öğrenilmesinden itibaren bir yıl ve her hâlde fiil tarihinden itibaren beş yıl içinde idareye başvurulması gerekir. Eylem aynı zamanda suç oluşturuyorsa daha uzun olan ceza zamanaşımı süreleri uygulanabilir.',
    answerEn: 'Contractual claims against private hospitals and doctors are generally subject to a five-year limitation period; tort claims to two years from learning of the damage and the person liable, and ten years in any event. Against state hospitals, an application must be made to the administration within one year of learning of the act and the damage, and in any event within five years of the act. If the act is also a criminal offence, the longer criminal limitation periods may apply.',
  },

  // ---------------------------------------------------------------- Bankacılık ve Finans Hukuku
  {
    area: BANKA,
    question: 'Mobil veya internet bankacılığı hesabımdan bilgim dışında para çekildi ya da kredi kullanıldı; bankanın sorumluluğu var mı?',
    questionEn: 'Money was withdrawn or a loan taken out from my mobile or internet banking account without my knowledge. Is the bank liable?',
    answer: 'Bankalar güven kurumlarıdır; mevduatı korumak, bilgi sistemlerinin güvenliğini sağlamak ve olağan dışı işlemleri (alışılmışın dışında yüksek tutarlı transferler, gece saatlerinde hızlı kredi kullanımı vb.) tespit ederek müşteriyi uyarmakla yükümlüdür. Yargıtay içtihatlarına göre bankanın gerekli güvenlik önlemlerini almadığı ve müşterinin ağır kusurunun ispatlanamadığı durumlarda bankanın tazminat sorumluluğu ve kredi borcundan kurtulma (menfi tespit) gündeme gelebilir.',
    answerEn: 'Banks are institutions of trust: they must protect deposits, keep their systems secure and detect unusual transactions (unusually large transfers, rapid loans taken out at night, etc.) and warn the customer. According to Court of Cassation case law, where the bank did not take the necessary security measures and gross fault by the customer cannot be proven, the bank may be liable for damages and the customer may be released from the loan debt through an action for a declaration of non-indebtedness.',
  },
  {
    area: BANKA,
    question: 'Banka hesabından veya kredi kartından izinsiz işlem yapıldığında ilk olarak ne yapılmalıdır?',
    questionEn: 'What should be done first when an unauthorised transaction is made from a bank account or credit card?',
    answer: 'İzinsiz işlem fark edildiği anda vakit kaybetmeden bankanın çağrı merkezine ve şubesine yazılı bildirimde bulunulmalı, harcama itirazı yapılmalı ve hesap ile kartlar kullanıma kapatılmalıdır. Aynı zamanda Cumhuriyet başsavcılığına suç duyurusunda bulunulması ve bankadan işlem saatleri, IP adresleri ile SMS ve çağrı doğrulama kayıtlarının saklanmasının istenmesi, ileride açılacak davada belirleyici delil oluşturur.',
    answerEn: 'As soon as an unauthorised transaction is noticed, the bank’s call centre and branch should be notified in writing without delay, the transaction disputed, and the account and cards blocked. At the same time, filing a criminal complaint with the public prosecutor and asking the bank to preserve transaction times, IP addresses and SMS and call verification records provide decisive evidence for any later case.',
  },
  {
    area: BANKA,
    question: 'Kredi sözleşmelerinde kefaletin geçerliliği ve ipoteğin kaldırılması nasıl sağlanır?',
    questionEn: 'How are guarantees validated and mortgages released in loan agreements?',
    answer: 'Kefaletin geçerli olabilmesi için kefilin sorumlu olacağı azami tutarı, kefalet tarihini ve müteselsil kefil olduğunu kendi el yazısıyla yazması; evli kefillerde ise (kanundaki istisnalar dışında) eşin yazılı rızasının alınması gerekir. Kredi borcu tamamen ödendiği hâlde banka tarafından tapudan kaldırılmayan ipotekler için ipoteğin kaldırılması (fekki) davası açılabilir.',
    answerEn: 'For a guarantee to be valid, the guarantor must write the maximum amount of liability, the date and, for a joint guarantee, that they are jointly liable, in their own handwriting; for married guarantors, the spouse’s written consent is also required, subject to the exceptions in the law. Where a mortgage is not removed from the land registry by the bank although the loan has been repaid in full, an action for release of the mortgage can be filed.',
  },
  {
    area: BANKA,
    question: 'Ticari kredinin banka tarafından kat edilmesi (hesap kat ihtarı) hâlinde işletmeler ne yapabilir?',
    questionEn: 'What can a business do when the bank accelerates a commercial loan (account closure notice)?',
    answer: 'Bankanın kredi hesabını kat ederek gönderdiği noter ihtarnamesine karşı borçlu işletme veya kefiller, tebliğden itibaren bir ay içinde hesap özetinin içeriğine noter aracılığıyla itiraz edebilir. İtiraz edilmezse hesap özeti İcra ve İflas Kanunu’nun 68/b maddesi kapsamında kesinleşmiş sayılabileceğinden, faiz oranları, komisyonlar ve teminatların hızla incelenmesi gerekir.',
    answerEn: 'Against the notarised notice sent by the bank when accelerating the loan, the borrowing business or guarantors can object to the content of the account statement through a notary within one month of service. If no objection is made, the statement may be deemed final under Article 68/b of the Enforcement and Bankruptcy Law, so interest rates, fees and collateral should be reviewed promptly.',
  },
  {
    area: BANKA,
    question: 'Faktoring, finansal kiralama (leasing) ve ödeme kuruluşlarıyla yaşanan uyuşmazlıklar nasıl çözülür?',
    questionEn: 'How are disputes with factoring, leasing and payment companies resolved?',
    answer: 'Faktoring işlemlerindeki rücu ve çek veya fatura devri uyuşmazlıkları, finansal kiralama sözleşmelerinin feshi ve malın iadesi ile ödeme ve elektronik para kuruluşlarıyla yaşanan blokaj veya transfer uyuşmazlıkları ticari niteliktedir. Bu uyuşmazlıklarda sözleşme hükümleri ile BDDK ve TCMB düzenlemeleri çerçevesinde, zorunlu ticari arabuluculuk sonrasında asliye ticaret mahkemelerinde çözüm aranır.',
    answerEn: 'Recourse and cheque or invoice assignment disputes in factoring, termination of financial leases and return of the asset, and freezes or transfer disputes with payment and electronic money institutions are commercial in nature. They are resolved under the contract terms and the regulations of the Banking Regulation and Supervision Agency and the Central Bank, before the commercial courts after mandatory commercial mediation.',
  },
]
