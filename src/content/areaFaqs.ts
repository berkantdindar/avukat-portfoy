/**
 * Practice-area questions: three per area, counting the seed's existing ones.
 * `area` is the Turkish practice-area title (src/content/practiceAreas.ts).
 * Used by the seed and by scripts/add-faqs.ts so both stay in step.
 */
type AreaFaq = { area: string; question: string; questionEn: string; answer: string; answerEn: string }

export const AREA_FAQS: AreaFaq[] = [
  // Gayrimenkul Hukuku (the seed already has the unpaid-rent question)
  {
    area: 'Gayrimenkul Hukuku',
    question: 'Ortaklığın giderilmesi (izale-i şuyu) davası nedir?',
    questionEn: 'What is an action for partition of co-owned property?',
    answer: 'Paylı veya elbirliği mülkiyetindeki bir taşınmazda paydaşlardan her biri ortaklığın sona erdirilmesini isteyebilir. Mahkeme, taşınmaz bölünmeye elverişliyse aynen taksim, değilse satış yoluyla ortaklığı giderir. Taşınmazlara ilişkin bu davalarda, dava açmadan önce arabulucuya başvurmak zorunludur.',
    answerEn: 'Any co-owner of a jointly owned property can ask for the co-ownership to be ended. The court divides the property in kind if it can be divided, and otherwise orders its sale. For immovable property, applying to a mediator is mandatory before filing the case.',
  },
  {
    area: 'Gayrimenkul Hukuku',
    question: 'Tapu iptali ve tescil davası hangi durumlarda açılır?',
    questionEn: 'When can an action for cancellation of title and registration be filed?',
    answer: 'Tapu kaydının sahte vekâletname, ehliyetsizlik, muvazaa veya aile konutunun eşin rızası olmadan devri gibi hukuka aykırı bir sebeple oluştuğu durumlarda gerçek hak sahibi, kaydın iptalini ve taşınmazın adına tescilini isteyebilir. Uygulanacak süreler ve gerekli deliller, iptal sebebine göre değişir.',
    answerEn: 'Where a title entry was created on an unlawful basis, such as a forged power of attorney, lack of capacity, a sham transaction or the transfer of the family home without the spouse’s consent, the true owner can ask for the entry to be cancelled and the property registered in their name. Time limits and the evidence required depend on the ground relied on.',
  },
  // İş Hukuku (the seed already has the dismissal question)
  {
    area: 'İş Hukuku',
    question: 'Kıdem tazminatına hak kazanmak için hangi şartlar gerekir?',
    questionEn: 'What are the conditions for severance pay?',
    answer: 'İşçinin aynı işverene bağlı olarak en az bir yıl çalışmış olması ve iş sözleşmesinin kanunda sayılan hâllerden biriyle sona ermesi gerekir: işverenin haklı bir neden olmadan feshi, işçinin haklı nedenle feshi, askerlik, emeklilik, kadın işçinin evlilikten sonraki bir yıl içinde ayrılması veya ölüm. Kendi isteğiyle istifa eden işçi kural olarak kıdem tazminatı alamaz.',
    answerEn: 'The employee must have worked for the same employer for at least one year, and the contract must end in one of the ways set out in the law: termination by the employer without just cause, termination by the employee for just cause, military service, retirement, a female employee leaving within one year of marriage, or death. An employee who simply resigns is generally not entitled to severance pay.',
  },
  {
    area: 'İş Hukuku',
    question: 'İşçilik alacaklarında zamanaşımı süresi nedir?',
    questionEn: 'What is the limitation period for employee receivables?',
    answer: 'Kıdem ve ihbar tazminatı, ücret, fazla mesai, yıllık izin ücreti gibi işçilik alacaklarında zamanaşımı süresi beş yıldır. Süre, alacağın muaccel olduğu tarihten, çoğunlukla iş sözleşmesinin sona erdiği tarihten itibaren işlemeye başlar. Arabulucuya başvuru, zamanaşımını durdurur.',
    answerEn: 'Employee receivables such as severance and notice pay, wages, overtime and annual leave pay are subject to a five-year limitation period. It generally starts to run when the claim falls due, usually when the employment contract ends. Applying to a mediator suspends the limitation period.',
  },
  // Aile Hukuku (the seed already has the uncontested divorce question)
  {
    area: 'Aile Hukuku',
    question: 'Çekişmeli boşanma davası ne kadar sürer?',
    questionEn: 'How long does a contested divorce take?',
    answer: 'Süre; tanık sayısına, delillerin toplanmasına, bilirkişi ve sosyal inceleme raporlarına ve mahkemenin iş yüküne göre değişir. İlk derece mahkemesindeki yargılama çoğunlukla bir ila iki yıl sürer; istinaf ve temyiz aşamaları bu süreyi uzatabilir.',
    answerEn: 'The duration depends on the number of witnesses, the gathering of evidence, expert and social investigation reports, and the court’s workload. Proceedings at first instance usually take one to two years; appeals can extend this.',
  },
  {
    area: 'Aile Hukuku',
    question: 'Velayet kararı verilirken nelere bakılır?',
    questionEn: 'What does the court consider when deciding custody?',
    answer: 'Belirleyici ölçüt çocuğun üstün yararıdır. Mahkeme; çocuğun yaşını, eğitim ve bakım ihtiyaçlarını, ebeveynlerle bağını ve yaşam koşullarını değerlendirir, gerekirse uzman raporu alır ve idrak çağındaki çocuğun görüşünü dinler. Velayeti verilmeyen ebeveyn ile çocuk arasında kişisel ilişki kurulur.',
    answerEn: 'The decisive criterion is the best interests of the child. The court considers the child’s age, educational and care needs, bond with each parent and living conditions, obtains expert reports where necessary and hears a child who is old enough to form views. Contact arrangements are made for the parent who does not receive custody.',
  },
  // Miras Hukuku
  {
    area: 'Miras Hukuku',
    question: 'Mirasçılık belgesi (veraset ilamı) nasıl alınır?',
    questionEn: 'How is a certificate of inheritance obtained?',
    answer: 'Mirasçılık belgesi notere veya sulh hukuk mahkemesine başvurularak alınabilir. Nüfus kayıtlarının yeterli olduğu ve yabancılık unsuru bulunmayan durumlarda noterden kısa sürede alınabilir; diğer durumlarda mahkemeye başvurulması gerekir.',
    answerEn: 'A certificate of inheritance can be obtained from a notary or a civil court of peace. Where civil registry records are sufficient and there is no foreign element, a notary can issue it quickly; otherwise an application to the court is required.',
  },
  {
    area: 'Miras Hukuku',
    question: 'Mirası reddetmek için bir süre var mı?',
    questionEn: 'Is there a deadline for renouncing an inheritance?',
    answer: 'Yasal mirasçılar, miras bırakanın ölümünü öğrendikleri tarihten itibaren üç ay içinde sulh hukuk mahkemesine beyanda bulunarak mirası reddedebilir. Ölüm tarihinde terekenin borca batık olduğu açıkça belli veya resmen tespit edilmişse miras reddedilmiş sayılır.',
    answerEn: 'Statutory heirs can renounce an inheritance by declaration to the civil court of peace within three months of learning of the death. Where the estate was clearly insolvent at the time of death, or its insolvency has been officially established, the inheritance is deemed renounced.',
  },
  {
    area: 'Miras Hukuku',
    question: 'Saklı pay nedir, ihlal edilirse ne yapılabilir?',
    questionEn: 'What is a reserved share and what can be done if it is infringed?',
    answer: 'Saklı pay; altsoy, ana-baba ve sağ kalan eş için kanunla korunan miras payıdır. Miras bırakan vasiyetname veya bağışlarla bu payları ihlal etmişse saklı pay sahipleri tenkis davası açabilir. Dava, ihlalin öğrenilmesinden itibaren bir yıl ve her hâlde on yıl içinde açılmalıdır.',
    answerEn: 'A reserved share is the portion of the estate protected by law for descendants, parents and the surviving spouse. If the deceased infringed these shares through a will or gifts, the heirs concerned can bring a reduction claim within one year of learning of the infringement and in any event within ten years.',
  },
  // Ceza Hukuku
  {
    area: 'Ceza Hukuku',
    question: 'Suç duyurusu nasıl yapılır?',
    questionEn: 'How is a criminal complaint made?',
    answer: 'Suç duyurusu Cumhuriyet başsavcılığına veya kolluğa yazılı ya da sözlü olarak yapılabilir; olayın açıkça anlatılması ve varsa delil ile tanıkların bildirilmesi önemlidir. Şikâyete bağlı suçlarda, fiilin ve failin öğrenilmesinden itibaren altı ay içinde şikâyette bulunulmalıdır.',
    answerEn: 'A criminal complaint can be made in writing or orally to the public prosecutor’s office or the police; it is important to describe the events clearly and to name any evidence and witnesses. For offences prosecuted only on complaint, the complaint must be filed within six months of learning of the act and the offender.',
  },
  {
    area: 'Ceza Hukuku',
    question: 'Gözaltına alınan kişinin avukattan yararlanma hakkı var mı?',
    questionEn: 'Does a person in police custody have the right to a lawyer?',
    answer: 'Evet. Şüpheli, soruşturmanın her aşamasında müdafi yardımından yararlanabilir ve ifadesinden önce avukatıyla görüşebilir. Avukat seçme imkânı yoksa istemesi hâlinde baro tarafından avukat görevlendirilir. Şüphelinin susma hakkı da bulunmaktadır.',
    answerEn: 'Yes. A suspect can have the assistance of defence counsel at every stage of the investigation and can consult a lawyer before giving a statement. If the suspect cannot appoint one, the bar assigns a lawyer on request. The suspect also has the right to remain silent.',
  },
  {
    area: 'Ceza Hukuku',
    question: 'Ceza hukukunda uzlaşma nedir?',
    questionEn: 'What is reconciliation in criminal proceedings?',
    answer: 'Kanunda sayılan bazı suçlarda şüpheli veya sanık ile mağdur, bir uzlaştırmacı aracılığıyla anlaşmaya varabilir. Uzlaşma sağlanır ve kararlaştırılan edim yerine getirilirse soruşturma aşamasında kovuşturmaya yer olmadığına, kovuşturma aşamasında ise davanın düşmesine karar verilir.',
    answerEn: 'For certain offences listed in the law, the suspect or defendant and the victim can reach an agreement through a conciliator. If agreement is reached and its terms are fulfilled, the prosecutor decides not to prosecute or, if the case is already in court, the case is dismissed.',
  },
  // Ticaret Hukuku
  {
    area: 'Ticaret Hukuku',
    question: 'Şirket kurarken limited şirket mi anonim şirket mi tercih edilmeli?',
    questionEn: 'Should I set up a limited company or a joint stock company?',
    answer: 'Seçim; sermaye ihtiyacına, ortak sayısına, pay devrinin kolaylığına, yönetim yapısına ve ortakların sorumluluğuna göre yapılmalıdır. Limited şirkette pay devri noter onayı ve genel kurul onayı gerektirirken anonim şirkette paylar daha kolay devredilir. İş planına uygun yapının kuruluştan önce belirlenmesi önemlidir.',
    answerEn: 'The choice depends on capital needs, the number of shareholders, how easily shares can be transferred, the management structure and the shareholders’ liability. Transferring shares in a limited company requires notarisation and the approval of the general assembly, while shares in a joint stock company are easier to transfer. Choosing the structure that suits the business plan before incorporation is important.',
  },
  {
    area: 'Ticaret Hukuku',
    question: 'Karşılıksız çek için hangi yollara başvurulabilir?',
    questionEn: 'What can be done about a bounced cheque?',
    answer: 'Çekin ibraz süresi içinde bankaya ibraz edilip karşılıksız işlemi yaptırılması gerekir. Ardından kambiyo senetlerine özgü haciz yoluyla icra takibi başlatılabilir; bu yol, genel takibe göre daha hızlı sonuç verir. Çek Kanunu kapsamındaki cezai süreç de ayrıca gündeme gelebilir.',
    answerEn: 'The cheque must be presented to the bank within the presentation period and recorded as dishonoured. Enforcement proceedings specific to negotiable instruments can then be started, which are faster than ordinary proceedings. Criminal proceedings under the Cheque Law may also apply.',
  },
  {
    area: 'Ticaret Hukuku',
    question: 'Ticari davalarda arabuluculuk zorunlu mu?',
    questionEn: 'Is mediation mandatory in commercial disputes?',
    answer: 'Konusu bir miktar paranın ödenmesi olan alacak ve tazminat talepli ticari davalarda, dava açmadan önce arabulucuya başvurulması zorunludur. Arabuluculukta anlaşma sağlanamazsa son tutanakla birlikte dava açılabilir.',
    answerEn: 'For commercial claims seeking payment of a sum of money or compensation, applying to a mediator before filing a case is mandatory. If no agreement is reached, the case can be filed with the final mediation report.',
  },
  // İcra ve İflas Hukuku
  {
    area: 'İcra ve İflas Hukuku',
    question: 'Ödeme emrine itiraz süresi ne kadardır?',
    questionEn: 'What is the deadline for objecting to a payment order?',
    answer: 'İlamsız icra takiplerinde ödeme emrinin tebliğinden itibaren yedi gün içinde icra dairesine itiraz edilebilir. Çek ve senet gibi kambiyo senetlerine dayalı takiplerde bu süre beş gündür. Süresinde itiraz edilmezse takip kesinleşir ve haciz aşamasına geçilebilir.',
    answerEn: 'In enforcement proceedings without a court judgment, an objection can be filed with the enforcement office within seven days of service of the payment order. For proceedings based on negotiable instruments such as cheques and promissory notes, the period is five days. If no objection is filed in time, the proceedings become final and attachment can follow.',
  },
  {
    area: 'İcra ve İflas Hukuku',
    question: 'Menfi tespit ve istirdat davaları arasındaki fark nedir?',
    questionEn: 'What is the difference between a negative declaratory action and a restitution action?',
    answer: 'Menfi tespit davası, borçlu olunmadığının tespiti için ödeme yapılmadan önce açılır. İstirdat davası ise icra takibi baskısı altında ödenmiş paranın geri alınması için, ödeme tarihinden itibaren bir yıl içinde açılır.',
    answerEn: 'A negative declaratory action is filed before payment to establish that the debt is not owed. A restitution action is filed to recover money paid under the pressure of enforcement proceedings, within one year of payment.',
  },
  {
    area: 'İcra ve İflas Hukuku',
    question: 'Maaşa haciz konulabilir mi?',
    questionEn: 'Can wages be attached?',
    answer: 'Evet. Maaş ve ücretler, nafaka alacakları dışında kural olarak dörtte birinden az olmamak üzere haczedilebilir. Emekli aylıkları ise kanunda sayılan istisnalar dışında haczedilemez.',
    answerEn: 'Yes. Except for maintenance claims, salaries and wages can generally be attached up to at least a quarter of their amount. Retirement pensions cannot be attached, apart from the exceptions set out in the law.',
  },
  // Tüketici Hukuku
  {
    area: 'Tüketici Hukuku',
    question: 'Ayıplı ürün aldım, haklarım nelerdir?',
    questionEn: 'I bought a defective product. What are my rights?',
    answer: 'Tüketici; sözleşmeden dönme, ayıp oranında bedel indirimi, ücretsiz onarım veya ürünün ayıpsız bir misliyle değiştirilmesi seçeneklerinden birini kullanabilir. Seçim hakkı tüketiciye aittir ve şartları varsa ayrıca tazminat da talep edilebilir.',
    answerEn: 'The consumer can withdraw from the contract, ask for a price reduction proportionate to the defect, request free repair, or have the product replaced with a non-defective one. The choice belongs to the consumer, and compensation can also be claimed where the conditions are met.',
  },
  {
    area: 'Tüketici Hukuku',
    question: 'Tüketici hakem heyetine mi, mahkemeye mi başvurmalıyım?',
    questionEn: 'Should I apply to the consumer arbitration committee or to court?',
    answer: 'Her yıl yeniden belirlenen parasal sınırın altındaki uyuşmazlıklarda tüketici hakem heyetine başvurmak zorunludur. Bu sınırın üzerindeki uyuşmazlıklarda tüketici mahkemesinde dava açılır; dava açmadan önce de arabulucuya başvurulması gerekir.',
    answerEn: 'Disputes below a monetary threshold set each year must go to the consumer arbitration committee. Disputes above the threshold go to the consumer court, and applying to a mediator is required before filing the case.',
  },
  {
    area: 'Tüketici Hukuku',
    question: 'İnternetten aldığım ürünü iade edebilir miyim?',
    questionEn: 'Can I return a product I bought online?',
    answer: 'Mesafeli satışlarda tüketici, ürünü teslim aldığı tarihten itibaren on dört gün içinde herhangi bir gerekçe göstermeden ve cezai şart ödemeden cayma hakkını kullanabilir. Kişiye özel üretilen, çabuk bozulan veya ambalajı açılmış hijyen ürünleri gibi bazı ürünlerde bu hak bulunmaz.',
    answerEn: 'In distance sales, the consumer can withdraw within fourteen days of delivery without giving a reason or paying a penalty. The right does not apply to some products, such as made-to-order items, perishable goods or hygiene products whose packaging has been opened.',
  },
  // Sigorta Hukuku
  {
    area: 'Sigorta Hukuku',
    question: 'Trafik kazasında karşı tarafın sigortasından tazminat nasıl alınır?',
    questionEn: 'How do I claim compensation from the other driver’s insurer after a traffic accident?',
    answer: 'Önce kusurlu aracın zorunlu trafik sigortasını yapan şirkete, gerekli belgelerle yazılı başvuru yapılmalıdır. Şirket kanuni süre içinde ödeme yapmaz veya eksik öderse Sigorta Tahkim Komisyonuna başvurulabilir ya da dava açılabilir.',
    answerEn: 'First, a written claim with the required documents must be submitted to the company that issued the at-fault vehicle’s compulsory traffic insurance. If the company does not pay within the statutory period or pays only in part, an application can be made to the Insurance Arbitration Commission or a case can be filed.',
  },
  {
    area: 'Sigorta Hukuku',
    question: 'Sigorta Tahkim Komisyonu nedir?',
    questionEn: 'What is the Insurance Arbitration Commission?',
    answer: 'Sigorta şirketleri ile sigortalılar veya hak sahipleri arasındaki uyuşmazlıkları mahkemelere göre daha kısa sürede çözmek için kurulmuş bir tahkim kuruluşudur. Belirli tutarın altındaki kararlar kesindir; daha yüksek tutarlı kararlara itiraz edilebilir.',
    answerEn: 'It is an arbitration body set up to resolve disputes between insurance companies and policyholders or beneficiaries faster than the courts. Decisions below a certain amount are final; decisions involving higher amounts can be challenged.',
  },
  {
    area: 'Sigorta Hukuku',
    question: 'Kaza sonrası araç değer kaybı talep edilebilir mi?',
    questionEn: 'Can loss of vehicle value be claimed after an accident?',
    answer: 'Evet. Kazada hasar gören ve onarılan aracın piyasa değerinde oluşan düşüş, kusurlu tarafın zorunlu trafik sigortasından talep edilebilir. Tazminatın miktarı; aracın yaşına, kilometresine, hasarın niteliğine ve kusur oranına göre bilirkişi incelemesiyle belirlenir.',
    answerEn: 'Yes. The drop in market value of a vehicle damaged and repaired after an accident can be claimed from the at-fault party’s compulsory traffic insurer. The amount is determined by expert assessment based on the vehicle’s age, mileage, the nature of the damage and the degree of fault.',
  },
  // Sözleşmeler ve Borçlar Hukuku
  {
    area: 'Sözleşmeler ve Borçlar Hukuku',
    question: 'Sözlü olarak yapılan sözleşme geçerli midir?',
    questionEn: 'Is an oral contract valid?',
    answer: 'Kural olarak sözleşmeler herhangi bir şekle bağlı değildir ve sözlü olarak da kurulabilir. Ancak taşınmaz satışı veya kefalet gibi kanunun yazılı ya da resmî şekil öngördüğü sözleşmeler, bu şekle uyulmadan yapılırsa geçersizdir. İspat kolaylığı için önemli sözleşmelerin yazılı yapılması önerilir.',
    answerEn: 'As a rule, contracts are not subject to any form and can be made orally. However, contracts for which the law requires written or official form, such as the sale of real estate or a suretyship, are invalid if that form is not followed. Putting important contracts in writing is advisable for ease of proof.',
  },
  {
    area: 'Sözleşmeler ve Borçlar Hukuku',
    question: 'Haksız fiilden doğan tazminat için süre var mı?',
    questionEn: 'Is there a deadline for tort claims?',
    answer: 'Tazminat talebi, zararın ve tazminat yükümlüsünün öğrenildiği tarihten itibaren iki yıl ve her hâlde fiilin işlendiği tarihten itibaren on yıl içinde ileri sürülmelidir. Fiil aynı zamanda bir suç oluşturuyorsa ve ceza kanunu daha uzun bir zamanaşımı öngörüyorsa bu süre uygulanır.',
    answerEn: 'A claim must be brought within two years of learning of the damage and the person liable, and in any event within ten years of the act. If the act is also a criminal offence and criminal law provides a longer limitation period, that period applies.',
  },
  {
    area: 'Sözleşmeler ve Borçlar Hukuku',
    question: 'Karşı taraf sözleşmeye uymazsa ne yapılabilir?',
    questionEn: 'What can be done if the other party breaches the contract?',
    answer: 'Borçlu temerrüde düştüğünde alacaklı, uygun bir süre vererek ifa ile gecikme tazminatı isteyebilir ya da ifadan vazgeçip olumlu zararının tazminini veya sözleşmeden dönerek uğradığı zararın giderilmesini talep edebilir. İzlenecek yol, sözleşmenin türüne ve somut duruma göre belirlenir.',
    answerEn: 'When the debtor is in default, the creditor can set a reasonable period and claim performance plus damages for delay, or waive performance and claim expectation damages, or withdraw from the contract and claim compensation. The right course depends on the type of contract and the circumstances.',
  },
  // İdare Hukuku
  {
    area: 'İdare Hukuku',
    question: 'İdari işlemlere karşı dava açma süresi nedir?',
    questionEn: 'What is the deadline for challenging an administrative act?',
    answer: 'Özel kanunlarda ayrı bir süre öngörülmedikçe idare mahkemelerinde dava açma süresi, işlemin yazılı bildiriminden itibaren altmış gündür. Vergi mahkemelerinde bu süre otuz gündür. Sürenin kaçırılması dava hakkının kaybına yol açar.',
    answerEn: 'Unless a specific law provides otherwise, the time limit for filing a case in administrative courts is sixty days from written notification of the act. In tax courts it is thirty days. Missing the deadline results in loss of the right to sue.',
  },
  {
    area: 'İdare Hukuku',
    question: 'Tam yargı davası nedir?',
    questionEn: 'What is a full remedy action?',
    answer: 'İdarenin işlem veya eylemleri nedeniyle zarara uğrayanların, bu zararın tazmini için idareye karşı açtığı davadır. İdari eylemden doğan zararlarda dava açmadan önce idareye başvurulması gerekir; bu başvuru, eylemin öğrenilmesinden itibaren bir yıl ve her hâlde beş yıl içinde yapılmalıdır.',
    answerEn: 'It is an action brought against the administration by those who have suffered damage from its acts or actions, seeking compensation. For damage caused by administrative actions, an application must first be made to the administration within one year of learning of the action and in any event within five years.',
  },
  {
    area: 'İdare Hukuku',
    question: 'Belediye para cezasına itiraz edilebilir mi?',
    questionEn: 'Can a municipal fine be challenged?',
    answer: 'Evet. Cezanın dayanağına göre başvuru yolu değişir: Kabahatler Kanunu kapsamındaki idari para cezalarına tebliğden itibaren on beş gün içinde sulh ceza hâkimliğine başvurulur; imar para cezaları gibi bazı cezalar ise idare mahkemesinde dava konusu edilir.',
    answerEn: 'Yes. The route depends on the legal basis of the fine: administrative fines under the Misdemeanours Law are challenged before the criminal judgeship of peace within fifteen days of service, while some fines, such as zoning fines, are challenged in the administrative court.',
  },
  // Vergi Hukuku
  {
    area: 'Vergi Hukuku',
    question: 'Vergi ve ceza ihbarnamesine karşı ne yapılabilir?',
    questionEn: 'What can be done about a tax and penalty notice?',
    answer: 'İhbarnamenin tebliğinden itibaren otuz gün içinde vergi mahkemesinde dava açılabilir veya bu süre içinde uzlaşma talep edilebilir. Bazı durumlarda cezanın süresinde ödenmesi hâlinde indirimden yararlanmak da mümkündür. Hangi yolun uygun olduğu, tarhiyatın dayanağına göre değerlendirilmelidir.',
    answerEn: 'Within thirty days of service of the notice, a case can be filed in the tax court or settlement can be requested. In some cases a reduction is available if the penalty is paid on time. Which route is appropriate depends on the basis of the assessment.',
  },
  {
    area: 'Vergi Hukuku',
    question: 'Vergi uyuşmazlıklarında uzlaşma nedir?',
    questionEn: 'What is settlement in tax disputes?',
    answer: 'Uzlaşma, tarhiyat öncesinde veya sonrasında vergi idaresi ile mükellefin vergi ve ceza tutarı üzerinde anlaşmasını sağlayan bir yoldur. Uzlaşılan tutarlar için dava açılamaz; uzlaşma sağlanamazsa kalan süre içinde dava açma hakkı devam eder.',
    answerEn: 'Settlement allows the tax administration and the taxpayer to agree on the amount of tax and penalty, before or after the assessment. Amounts settled cannot be challenged in court; if no settlement is reached, the right to sue continues within the remaining time.',
  },
  {
    area: 'Vergi Hukuku',
    question: 'Ödenmeyen vergi borcu için haciz uygulanabilir mi?',
    questionEn: 'Can unpaid tax be enforced by attachment?',
    answer: 'Vadesinde ödenmeyen vergi borcu için önce ödeme emri gönderilir. Borçlu, ödeme emrinin tebliğinden itibaren on beş gün içinde borcu ödeyebilir veya vergi mahkemesinde dava açabilir; bu süre içinde ödeme yapılmaz ve dava açılmazsa haciz yoluna gidilebilir.',
    answerEn: 'For tax not paid on time, a payment order is first issued. The debtor can pay or file a case in the tax court within fifteen days of service; if neither happens within that time, attachment can follow.',
  },
  // Sosyal Güvenlik Hukuku
  {
    area: 'Sosyal Güvenlik Hukuku',
    question: 'Sigortasız çalıştırıldım, ne yapabilirim?',
    questionEn: 'I worked without being registered for social security. What can I do?',
    answer: 'Sigortasız veya eksik bildirilen çalışmaların tespiti için hizmet tespit davası açılabilir. Dava, çalışmanın geçtiği yılın sonundan itibaren beş yıl içinde açılmalıdır. İşyeri kayıtları, bordrolar ve tanık beyanları bu davalarda önemli delillerdir.',
    answerEn: 'A service determination case can be filed to have unregistered or under-reported work recognised. It must be filed within five years of the end of the year in which the work was performed. Workplace records, payslips and witness statements are key evidence.',
  },
  {
    area: 'Sosyal Güvenlik Hukuku',
    question: 'Emeklilik için gereken yaş ve prim günü nasıl belirlenir?',
    questionEn: 'How are the retirement age and required contribution days determined?',
    answer: 'Emeklilik şartları; ilk sigorta girişi tarihine, çalışma statüsüne (işçi, esnaf veya memur) ve cinsiyete göre farklılık gösterir. Kişinin durumuna uygun şartlar, SGK hizmet dökümü üzerinden ayrıca hesaplanmalıdır.',
    answerEn: 'Retirement conditions vary according to the date of first insurance registration, employment status (employee, self-employed or civil servant) and gender. The conditions that apply should be calculated individually from the person’s social security service record.',
  },
  {
    area: 'Sosyal Güvenlik Hukuku',
    question: 'SGK kararlarına itiraz edilebilir mi?',
    questionEn: 'Can decisions of the Social Security Institution be challenged?',
    answer: 'Evet. Çoğu durumda önce Sosyal Güvenlik Kurumuna itiraz edilmesi, itirazın reddedilmesi veya cevapsız kalması hâlinde iş mahkemesinde dava açılması gerekir. Prim borcu, aylık bağlanması ve hizmet süresi gibi konulardaki kararlar bu yolla denetlenebilir.',
    answerEn: 'Yes. In most cases an objection must first be filed with the Social Security Institution, and if it is rejected or left unanswered, a case can be filed in the labour court. Decisions on contribution debts, pension awards and service periods can be reviewed in this way.',
  },
  // Yabancılar ve Vatandaşlık Hukuku
  {
    area: 'Yabancılar ve Vatandaşlık Hukuku',
    question: 'Yabancılar Türkiye’de taşınmaz satın alabilir mi?',
    questionEn: 'Can foreigners buy property in Turkey?',
    answer: 'Evet, kanuni sınırlamalar çerçevesinde. Askerî yasak bölgeler ve güvenlik bölgelerinde edinim yapılamaz; ayrıca yabancıların bir ilçede edinebileceği toplam alan sınırlıdır. İşlemler tapu müdürlüğü üzerinden yürütülür ve bazı durumlarda ek izinler gerekir.',
    answerEn: 'Yes, within legal limits. Property cannot be acquired in military exclusion and security zones, and the total area foreigners can acquire in a district is limited. Transactions are handled by the land registry, and additional permits are required in some cases.',
  },
  {
    area: 'Yabancılar ve Vatandaşlık Hukuku',
    question: 'Yatırım yoluyla Türk vatandaşlığı nasıl kazanılır?',
    questionEn: 'How can Turkish citizenship be acquired through investment?',
    answer: 'Belirli tutarda taşınmaz edinimi, sabit sermaye yatırımı veya banka mevduatı gibi yatırımlarla istisnai yoldan vatandaşlık başvurusu yapılabilir. Yatırım tutarları ve şartlar mevzuatla zaman zaman değiştiğinden, başvurudan önce güncel kuralların kontrol edilmesi gerekir.',
    answerEn: 'Citizenship can be applied for on an exceptional basis through investments such as acquiring real estate of a certain value, fixed capital investment or bank deposits. Since the amounts and conditions change from time to time, the current rules should be checked before applying.',
  },
  {
    area: 'Yabancılar ve Vatandaşlık Hukuku',
    question: 'Yurt dışında alınan boşanma kararı Türkiye’de geçerli midir?',
    questionEn: 'Is a divorce granted abroad valid in Turkey?',
    answer: 'Yabancı mahkeme kararının Türkiye’de hüküm doğurması için kural olarak tanıma veya tenfiz davası açılması gerekir. Anlaşmalı boşanmaya ilişkin bazı kararlar ise şartları varsa nüfus müdürlüğü aracılığıyla idari yoldan tanınabilir.',
    answerEn: 'For a foreign judgment to take effect in Turkey, a recognition or enforcement case generally has to be filed. Some judgments on uncontested divorce can, where the conditions are met, be recognised administratively through the civil registry office.',
  },
  // Kişiler Hukuku
  {
    area: 'Kişiler Hukuku',
    question: 'İsim değişikliği davası nasıl açılır?',
    questionEn: 'How is a name change case filed?',
    answer: 'Adın değiştirilmesi için haklı bir sebebin bulunması gerekir. Dava, kişinin yerleşim yerindeki asliye hukuk mahkemesinde nüfus müdürlüğüne karşı açılır. Mahkeme haklı sebebin varlığını değerlendirir ve karar kesinleştikten sonra nüfus kaydı düzeltilir.',
    answerEn: 'A just cause is required to change a name. The case is filed against the civil registry office at the civil court of first instance where the person resides. The court assesses whether there is just cause, and the registry entry is corrected once the judgment becomes final.',
  },
  {
    area: 'Kişiler Hukuku',
    question: 'Yaş düzeltme davası açılabilir mi?',
    questionEn: 'Can a case be filed to correct a date of birth?',
    answer: 'Nüfus kaydındaki doğum tarihi gerçeğe aykırıysa yaş düzeltme davası açılabilir. Hastane ve okul kayıtları, tanık beyanları ve gerekirse adli tıp raporu gibi delillerle doğru tarih ispatlanır.',
    answerEn: 'If the date of birth in the civil registry is incorrect, a case can be filed to correct it. The correct date is proved with evidence such as hospital and school records, witness statements and, where necessary, a forensic medical report.',
  },
  {
    area: 'Kişiler Hukuku',
    question: 'İnternetteki hakaret içerikli paylaşımlar kaldırılabilir mi?',
    questionEn: 'Can insulting content online be removed?',
    answer: 'Kişilik haklarını ihlal eden içerikler için içeriğin kaldırılması ve erişimin engellenmesi talep edilebilir. Bunun yanında manevi tazminat davası açılabilir ve içerik suç oluşturuyorsa şikâyette bulunulabilir.',
    answerEn: 'For content that infringes personality rights, removal of the content and blocking of access can be requested. A claim for non-pecuniary damages can also be brought, and a criminal complaint can be filed if the content constitutes an offence.',
  },
  // Kat Mülkiyeti Hukuku
  {
    area: 'Kat Mülkiyeti Hukuku',
    question: 'Aidat ödemeyen kat malikine karşı ne yapılabilir?',
    questionEn: 'What can be done about an owner who does not pay maintenance fees?',
    answer: 'Yönetici veya diğer kat malikleri, ödenmeyen aidat ve giderler için icra takibi başlatabilir ya da dava açabilir. Gecikilen her ay için kanunda öngörülen gecikme tazminatı istenebilir ve alacak, borçlu kat malikinin bağımsız bölümü üzerinde kanuni ipotek hakkıyla güvence altındadır.',
    answerEn: 'The manager or the other owners can start enforcement proceedings or file a case for unpaid fees and expenses. Statutory late-payment compensation can be claimed for each month of delay, and the claim is secured by a statutory mortgage over the defaulting owner’s unit.',
  },
  {
    area: 'Kat Mülkiyeti Hukuku',
    question: 'Kat malikleri kurulu kararına itiraz edilebilir mi?',
    questionEn: 'Can a resolution of the owners’ assembly be challenged?',
    answer: 'Toplantıya katılıp karara karşı oy veren kat maliki, karar tarihinden itibaren bir ay içinde iptal davası açabilir. Toplantıya katılmayan kat maliki ise kararı öğrendiği tarihten itibaren bir ay ve her hâlde karar tarihinden itibaren altı ay içinde dava açabilir.',
    answerEn: 'An owner who attended the meeting and voted against the resolution can file an annulment case within one month of the resolution. An owner who did not attend can do so within one month of learning of it and in any event within six months of the resolution.',
  },
  {
    area: 'Kat Mülkiyeti Hukuku',
    question: 'Kat karşılığı inşaat sözleşmesi nasıl yapılmalıdır?',
    questionEn: 'How should a flat-for-land construction contract be made?',
    answer: 'Kat karşılığı inşaat sözleşmesi taşınmaz devri borcu içerdiği için noterde düzenleme şeklinde yapılmalıdır; aksi hâlde geçersizdir. Teslim süresi, gecikme cezası, bağımsız bölümlerin paylaşımı ve malzeme standartları gibi hususların sözleşmede açıkça yer alması, ileride doğabilecek uyuşmazlıkları önler.',
    answerEn: 'Because a flat-for-land construction contract involves an obligation to transfer real estate, it must be drawn up by a notary; otherwise it is invalid. Clearly setting out the delivery date, late-delivery penalties, the allocation of units and material standards helps prevent future disputes.',
  },
]
