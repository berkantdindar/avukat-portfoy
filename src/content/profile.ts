/**
 * Hero, short bio, "Hakkımda" page text and career rows per language, written in the first person.
 * Biography follows the office website draft (Dec 2026).
 * (The "Çalışma anlayışı" section in approach.ts stays impersonal.)
 * Used by the seed and by scripts/update-content.ts so both stay in step.
 */
import type { Locale } from '../i18n/config'

import { doc, h, p, ul } from './lexical'

type CareerRow = { year: string; description: string }
type Profile = { heroText: string; aboutShort: string; about: ReturnType<typeof doc>; career: CareerRow[] }

/** Career years are shared between languages; only the descriptions are translated. */
const CAREER_YEARS = ['2015 – 2019', '2020 – 2021', '2021 – 2022', '2021 –', '2026 –']
const career = (descriptions: string[]): CareerRow[] =>
  CAREER_YEARS.map((year, i) => ({ year, description: descriptions[i] }))

/** HEMAD role (added Dec 2026); scripts/update-about-hemad.ts adds the same texts to the live site. */
export const HEMAD = {
  tr: {
    paragraph:
      'Hukuk ve ekonominin kesiştiği alanlarda araştırma ve politika çalışmaları yürütmek amacıyla 2026 yılında Bursa’da kurulan Hukuk ve Ekonomi Araştırmaları Derneği’nin (HEMAD) kurucuları arasında yer alıyorum; derneğin Yönetim Kurulu Başkan Yardımcısı olarak görev yapıyorum.',
    career: 'Hukuk ve Ekonomi Araştırmaları Derneği (HEMAD), kurucu üye ve Yönetim Kurulu Başkan Yardımcısı',
  },
  en: {
    paragraph:
      'I am one of the founders of the Law and Economics Research Association (HEMAD), established in Bursa in 2026 to carry out research and policy work where law and economics meet, and I serve as Deputy Chair of its board.',
    career: 'Law and Economics Research Association (HEMAD), founding member and Deputy Chair of the board',
  },
}

export const PROFILE: Record<Locale, Profile> = {
  tr: {
    heroText:
      'Bursa’da avukatlık ve hukuki danışmanlık hizmeti veriyorum. Güncel içtihatlara dayanan analitik bir yaklaşım, titiz süreç takibi ve şeffaf iletişimle hukuki sürecin her aşamasında yanınızdayım.',
    aboutShort:
      'Bursa’da avukatlık ve hukuki danışmanlık hizmeti veriyorum. Her uyuşmazlığı kendi dinamikleriyle ele alıp dosyaya özgü stratejiler geliştiriyor, karmaşık süreçleri müvekkillerim için anlaşılır ve öngörülebilir kılmayı önemsiyorum.',
    about: doc(
      h('h2', 'Karmaşık hukuki süreçlerde analitik strateji ve şeffaf temsil'),
      p(
        '1997 yılında Bursa’nın Nilüfer ilçesinde doğdum. İlk ve orta öğrenimimi Bursa ve Muğla’da tamamladıktan sonra 2015–2019 yılları arasında Yalova Üniversitesi Hukuk Fakültesi’nde okudum. Yasal avukatlık stajımı 2020–2021 yıllarında Meysun Güler Avukatlık Ortaklığı bünyesinde yaptım.',
      ),
      p(
        'Mart 2021’den bu yana Bursa Barosu’na kayıtlı olarak avukatlık yapıyorum. 2021–2022 yıllarında vatani görevimi Turhal, Erbaa (Tokat) ve Yıldızeli (Sivas) ilçelerinde garnizon komutanı olarak, hukuk subayı sıfatıyla yerine getirdim. İyi düzeyde İngilizce biliyorum.',
      ),
      p(HEMAD.tr.paragraph),
      p(
        'Çalışmalarımı analitik düşünme, güncel içtihat takibi ve şeffaf iletişim ilkeleri üzerine kuruyorum. Her uyuşmazlığın kendine özgü dinamikleri olduğu bilinciyle, standart yaklaşımlar yerine dosyaya özgü stratejiler geliştiriyorum. Karmaşık görünen hukuki süreçleri müvekkillerim için anlaşılır, öngörülebilir ve yönetilebilir hâle getirmek temel önceliğim. Dava öncesi risk analizinden arabuluculuk görüşmelerine, yargılama aşamasından kararın icrasına kadar her adımda titiz bir evrak ve süreç takibi yürütüyorum.',
      ),
      h('h3', 'Çalışma ilkelerim'),
      ul([
        ['Analitik ve güncel yaklaşım: ', 'Değişen mevzuatı, Yargıtay ve Anayasa Mahkemesi kararlarını yakından takip ederek her dosyada doğru hukuki adımı zamanında atmak.'],
        ['Şeffaf iletişim: ', 'Hukuki süreci sade bir dille aktarmak ve her aşamada düzenli bilgilendirme sağlamak.'],
        ['Çözüm odaklılık: ', 'Zaman ve hak kayıplarının önüne geçmek için dava ve arabuluculuk yollarını birlikte değerlendirmek.'],
        ['Mesleki titizlik: ', 'Her dosyaya aynı özen ve sorumlulukla yaklaşmak; evrak ve UYAP takibini eksiksiz yürütmek.'],
      ]),
      p(
        'Gayrimenkul, iş, aile, miras, ceza ve ticaret hukuku başta olmak üzere bireysel müvekkillerime ve kurumsal yapılara önleyici hukuki danışmanlık ve dava takibi hizmeti sunuyorum.',
      ),
    ),
    career: career([
      'Yalova Üniversitesi Hukuk Fakültesi',
      'Avukatlık stajı, Meysun Güler Avukatlık Ortaklığı',
      'Vatani görev: hukuk subayı ve garnizon komutanı (Tokat, Sivas)',
      'Bursa Barosu’na kayıtlı avukat',
      HEMAD.tr.career,
    ]),
  },
  en: {
    heroText:
      'I provide legal representation and advice in Bursa. With an analytical approach based on current case law and transparent communication, I stand by you at every stage.',
    aboutShort:
      'I provide legal representation and advice in Bursa. I approach each dispute on its own terms, build case-specific strategies and make complex proceedings clear and predictable for my clients.',
    about: doc(
      h('h2', 'Analytical strategy and transparent representation in complex legal matters'),
      p(
        'I was born in 1997 in Nilüfer, Bursa. After completing my primary and secondary education in Bursa and Muğla, I studied at Yalova University Faculty of Law between 2015 and 2019. I completed my mandatory legal internship at Meysun Güler Law Partnership in 2020–2021.',
      ),
      p(
        'I have been a member of the Bursa Bar Association since March 2021. In 2021–2022 I completed my military service as a legal officer and garrison commander in Turhal and Erbaa (Tokat) and Yıldızeli (Sivas). I speak English at a good level.',
      ),
      p(HEMAD.en.paragraph),
      p(
        'I base my practice on analytical thinking, close attention to current case law and transparent communication. Knowing that every dispute has its own dynamics, I develop strategies specific to each case rather than relying on standard templates. My first priority is to make proceedings that seem complex clear, predictable and manageable for my clients. From pre-litigation risk analysis to mediation, and from trial to enforcement of the judgment, I keep careful track of every document and every step.',
      ),
      h('h3', 'My working principles'),
      ul([
        ['Analytical, up-to-date approach: ', 'Following changes in legislation and rulings of the Court of Cassation and the Constitutional Court closely, so the right step is taken on time.'],
        ['Transparent communication: ', 'Explaining the process in plain language and keeping clients informed at every stage.'],
        ['Solution-oriented: ', 'Weighing litigation and mediation together to avoid loss of time and rights.'],
        ['Professional diligence: ', 'Treating every case with the same care and responsibility, and tracking documents and court filings thoroughly.'],
      ]),
      p(
        'I advise individual clients and businesses, with a focus on real estate, employment, family, inheritance, criminal and commercial law, providing preventive legal advice and representation in court.',
      ),
    ),
    career: career([
      'Yalova University Faculty of Law',
      'Legal internship, Meysun Güler Law Partnership',
      'Military service: legal officer and garrison commander (Tokat, Sivas)',
      'Member of the Bursa Bar Association',
      HEMAD.en.career,
    ]),
  },
}
