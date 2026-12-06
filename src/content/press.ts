/**
 * Press coverage ("Basında"), newest first. Titles are the outlets' own headlines; excerpts are our
 * own short summaries. Where one programme was shared on several platforms (Instagram, Spotify,
 * YouTube), only the most accessible link is listed.
 * Used by the seed and by scripts/update-press.ts so both stay in step.
 */
type PressItem = {
  title: string
  titleEn: string
  outlet: string
  publishedAt: string
  url: string
  excerpt: string
  excerptEn: string
}

export const PRESS_ITEMS: PressItem[] = [
  {
    title: 'Bursa’dan hukuk ve ekonomi alanında önemli adım! HEMAD 2027 yol haritasını çizdi',
    titleEn: 'An important step in law and economics from Bursa: HEMAD sets its 2027 roadmap',
    outlet: 'Bursada Bugün',
    publishedAt: '2026-11-12',
    url: 'https://www.bursadabugun.com/haber/bursa-dan-hukuk-ve-ekonomi-alaninda-onemli-adim-hemad-2027-yol-haritasini-cizdi-1962836.html',
    excerpt: 'Hukuk ve Ekonomi Araştırmaları Derneği’nin (HEMAD) İstanbul’daki toplantısında derneğin 2027 çalışma planı ve öncelikli projeleri belirlendi.',
    excerptEn: 'At its meeting in Istanbul, the Law and Economics Research Association (HEMAD) set its 2027 work plan and priority projects.',
  },
  {
    title: 'HEMAD üyeleri İstanbul’da buluştu: 2027 hedefleri ve projeleri masaya yatırıldı',
    titleEn: 'HEMAD members meet in Istanbul to discuss 2027 goals and projects',
    outlet: 'Söz Bursa',
    publishedAt: '2026-11-11',
    url: 'https://www.sozbursa.com/bursa/hemad-uyeleri-istanbul-da-bulustu-2027-hedefleri-ve-projeleri-masaya-yatirildi-353714',
    excerpt: 'HEMAD üyeleri KPMG Türkiye’nin ev sahipliğinde bir araya gelerek derneğin 2027 hedeflerini ve projelerini görüştü.',
    excerptEn: 'HEMAD members came together at a meeting hosted by KPMG Türkiye to discuss the association’s goals and projects for 2027.',
  },
  {
    title: 'Hukuk ve Ekonomi Araştırmaları Derneği’nden 2027 İçin Yeni Dönem Hazırlığı',
    titleEn: 'Law and Economics Research Association prepares for a new period in 2027',
    outlet: 'Başkent Haber',
    publishedAt: '2026-11-10',
    url: 'https://baskenthaber.org/hukuk-ve-ekonomi-arastirmalari-derneginden-2027-icin-yeni-donem-hazirligi/',
    excerpt: 'Derneğin 2027 yılı çalışma alanları ve hedefleri, Kasım ayında İstanbul’da yapılan üye toplantısında ele alındı.',
    excerptEn: 'The association’s fields of work and goals for 2027 were discussed at a members’ meeting held in Istanbul in November.',
  },
  {
    title: 'Sivil Sesler | Hukuk ve Ekonomi: Günlük Hayatımızı Kim Belirliyor?',
    titleEn: 'Civil Voices | Law and Economics: Who Shapes Our Daily Lives?',
    outlet: 'Nilüfer Sivil Toplum İlişkileri',
    publishedAt: '2026-10-14',
    url: 'https://youtu.be/OBVpgRofoig',
    excerpt: 'Sivil Sesler programının 18. bölümünde HEMAD Yönetim Kurulu Başkan Yardımcısı Av. Berkay Dinçer Şenyol, hukuk ve ekonominin günlük hayata etkisini anlattı.',
    excerptEn: 'In episode 18 of the Civil Voices programme, Atty. Berkay Dinçer Şenyol, Deputy Chair of the HEMAD board, talked about how law and economics affect daily life.',
  },
  {
    title: 'HEMAD’da Bursa Valisi Ayyıldız’a ziyaret',
    titleEn: 'HEMAD visits Bursa Governor Ayyıldız',
    outlet: 'Bursada Bugün',
    publishedAt: '2026-10-07',
    url: 'https://www.bursadabugun.com/haber/hemad-da-bursa-valisi-ayyildiz-a-ziyaret-1954779.html',
    excerpt: 'Aralarında Yönetim Kurulu Başkan Yardımcısı Av. Berkay Dinçer Şenyol’un da bulunduğu HEMAD yönetimi, Bursa Valisi Erol Ayyıldız’ı ziyaret ederek derneğin çalışmalarını anlattı.',
    excerptEn: 'HEMAD’s board, including Deputy Chair Atty. Berkay Dinçer Şenyol, visited Bursa Governor Erol Ayyıldız and presented the association’s work.',
  },
  {
    title: 'PAÜ’den Ankara’da Stratejik İş Birliği Hamlesi! Akademi ve Meslek Dünyası Aynı Masada Buluştu',
    titleEn: 'Pamukkale University’s cooperation move in Ankara: academia and the profession at the same table',
    outlet: 'Denizli Online Haber',
    publishedAt: '2026-06-26',
    url: 'https://www.denizlionlinehaber.com.tr/gundem/pauden-ankarada-stratejik-is-birligi-hamlesi-akademi-ve-meslek-dunyasi-ayni-masada-bulustu/17749',
    excerpt: 'Pamukkale Üniversitesi ve HEMAD heyeti, Ankara’da TÜRMOB Genel Başkanı’nı ziyaret ederek hukuk ve ekonomi alanındaki ortak projeleri görüştü.',
    excerptEn: 'A delegation from Pamukkale University and HEMAD visited the President of TÜRMOB in Ankara to discuss joint projects in law and economics.',
  },
  {
    title: 'PAÜ Ekibinden Ankara’da Önemli Kurumsal Temas',
    titleEn: 'Pamukkale University team holds an important institutional meeting in Ankara',
    outlet: 'Pamukkale Üniversitesi',
    publishedAt: '2026-06-26',
    url: 'https://haber.pau.edu.tr/Haber/pau-ekibinden-ankarada-onemli-kurumsal-temas',
    excerpt: 'HEMAD Başkan Yardımcısı Av. Berkay Dinçer Şenyol’un da yer aldığı heyet, akademi ile meslek kuruluşları arasında ortak araştırma ve eğitim olanaklarını değerlendirdi.',
    excerptEn: 'The delegation, which included HEMAD Deputy Chair Atty. Berkay Dinçer Şenyol, explored joint research and training opportunities between academia and professional bodies.',
  },
  {
    title: 'Hukuk ve ekonomi dünyasında yeni dönem: HEMAD Bursa’da kuruldu',
    titleEn: 'A new era in law and economics: HEMAD founded in Bursa',
    outlet: 'Bursada Bugün',
    publishedAt: '2026-06-11',
    url: 'https://www.bursadabugun.com/haber/hukuk-ve-ekonomi-dunyasinda-yeni-donem-hemad-bursa-da-kuruldu-1927855.html',
    excerpt: 'Hukuk ve ekonomi alanında araştırma ve politika çalışmaları yürütmek üzere kurulan derneğin yönetiminde Av. Berkay Dinçer Şenyol, Yönetim Kurulu Başkan Yardımcısı olarak yer alıyor.',
    excerptEn: 'Atty. Berkay Dinçer Şenyol serves as Deputy Chair of the board of the newly founded association, which carries out research and policy work in law and economics.',
  },
  {
    title: 'Hukuk ve Ekonomi Araştırmaları Derneği’nden TBB’ye Ziyaret',
    titleEn: 'Law and Economics Research Association visits the Union of Turkish Bar Associations',
    outlet: 'Türkiye Barolar Birliği',
    publishedAt: '2026-06-08',
    url: 'https://www.barobirlik.org.tr/Haberler/hukuk-ve-ekonomi-arastirmalari-dernegi-nden-tbb-ye-ziyaret-86509',
    excerpt: 'HEMAD Başkanı ve yönetim kurulu üyeleri, Türkiye Barolar Birliği’ni ziyaret etti.',
    excerptEn: 'HEMAD’s chair and board members paid a visit to the Union of Turkish Bar Associations.',
  },
  {
    title: 'Tolga Bahadır Şimşek ile Geleceğe Doğru’nun konuğu; Avukat Berkay Dinçer Şenyol',
    titleEn: 'Attorney Berkay Dinçer Şenyol is the guest of “Geleceğe Doğru” with Tolga Bahadır Şimşek',
    outlet: 'Bursada Bugün TV',
    publishedAt: '2026-05-15',
    url: 'https://www.bursadabugun.com/video/tolga-bahadir-simsek-ile-gelecege-dogru-15-mayis-2026-avukat-berkay-dincer-senyol-177563.html',
    excerpt: 'Av. Berkay Dinçer Şenyol, Tolga Bahadır Şimşek’in sunduğu Geleceğe Doğru programının 15 Mayıs 2026 tarihli bölümüne konuk oldu; programın kaydı izlenebilir.',
    excerptEn: 'Atty. Berkay Dinçer Şenyol was the guest of the 15 May 2026 episode of Geleceğe Doğru, presented by Tolga Bahadır Şimşek; the recording can be watched online.',
  },
]
