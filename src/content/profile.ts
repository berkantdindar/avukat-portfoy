/**
 * Hero, short bio and "Hakkımda" page text per language, written in the first person.
 * (The "Çalışma anlayışı" section in approach.ts stays impersonal.)
 * Used by the seed and by scripts/update-content.ts so both stay in step.
 */
import type { Locale } from '../i18n/config'

import { doc, h, p, ul } from './lexical'

type Profile = { heroText: string; aboutShort: string; about: ReturnType<typeof doc> }

export const PROFILE: Record<Locale, Profile> = {
  tr: {
    heroText:
      'Bursa’da avukatlık ve hukuki danışmanlık hizmeti veriyorum. Güncel içtihatlara dayanan analitik bir yaklaşım, titiz süreç takibi ve şeffaf iletişimle hukuki sürecin her aşamasında yanınızdayım.',
    aboutShort:
      'Bursa’da avukatlık ve hukuki danışmanlık hizmeti veriyorum. Her uyuşmazlığı kendi dinamikleriyle ele alıp dosyaya özgü stratejiler geliştiriyor, karmaşık süreçleri müvekkillerim için anlaşılır ve öngörülebilir kılmayı önemsiyorum.',
    about: doc(
      h('h2', 'Karmaşık hukuki süreçlerde analitik strateji ve şeffaf temsil'),
      p(
        'Hukuki sorunlar yalnızca kanun maddelerinden ibaret değildir; kişilerin ve kurumların geleceğini, emeğini ve huzurunu doğrudan etkileyen süreçlerdir. Bursa’da sürdürdüğüm avukatlık ve hukuki danışmanlık çalışmalarımı analitik düşünme, güncel içtihat takibi ve şeffaf iletişim ilkeleri üzerine kuruyorum.',
      ),
      p(
        'Her uyuşmazlığın kendine özgü dinamikleri olduğu bilinciyle, standart yaklaşımlar yerine dosyaya özgü stratejiler geliştiriyorum. Karmaşık görünen hukuki süreçleri müvekkillerim için anlaşılır, öngörülebilir ve yönetilebilir hâle getirmek temel önceliğim. Dava öncesi risk analizinden arabuluculuk görüşmelerine, yargılama aşamasından kararın icrasına kadar her adımda titiz bir evrak ve süreç takibi yürütüyorum.',
      ),
      h('h3', 'Çalışma ilkelerim'),
      ul([
        ['Analitik ve güncel yaklaşım: ', 'Değişen mevzuatı, Yargıtay ve Anayasa Mahkemesi kararlarını yakından takip ederek her dosyada doğru hukuki adımı zamanında atmak.'],
        ['Şeffaf iletişim: ', 'Hukuki süreci sade bir dille aktarmak ve her aşamada düzenli bilgilendirme sağlamak.'],
        ['Çözüm odaklılık: ', 'Zaman ve hak kayıplarının önüne geçmek için dava ve arabuluculuk yollarını birlikte değerlendirmek.'],
        ['Mesleki titizlik: ', 'Her dosyaya aynı özen ve sorumlulukla yaklaşmak; evrak ve UYAP takibini eksiksiz yürütmek.'],
      ]),
      p(
        'İş hukuku, aile hukuku, gayrimenkul ve kira hukuku, icra hukuku ile ticari uyuşmazlıklar başta olmak üzere bireysel müvekkillerime ve kurumsal yapılara önleyici hukuki danışmanlık ve dava takibi hizmeti sunuyorum.',
      ),
    ),
  },
  en: {
    heroText:
      'I provide legal representation and advice in Bursa. With an analytical approach based on current case law and transparent communication, I stand by you at every stage.',
    aboutShort:
      'I provide legal representation and advice in Bursa. I approach each dispute on its own terms, build case-specific strategies and make complex proceedings clear and predictable for my clients.',
    about: doc(
      h('h2', 'Analytical strategy and transparent representation in complex legal matters'),
      p(
        'Legal problems are never just articles of law; they shape the future, the work and the peace of mind of the people and organisations involved. I base my legal practice in Bursa on analytical thinking, close attention to current case law and transparent communication.',
      ),
      p(
        'Knowing that every dispute has its own dynamics, I develop strategies specific to each case rather than relying on standard templates. My first priority is to make proceedings that seem complex clear, predictable and manageable for my clients. From pre-litigation risk analysis to mediation, and from trial to enforcement of the judgment, I keep careful track of every document and every step.',
      ),
      h('h3', 'My working principles'),
      ul([
        ['Analytical, up-to-date approach: ', 'Following changes in legislation and rulings of the Court of Cassation and the Constitutional Court closely, so the right step is taken on time.'],
        ['Transparent communication: ', 'Explaining the process in plain language and keeping clients informed at every stage.'],
        ['Solution-oriented: ', 'Weighing litigation and mediation together to avoid loss of time and rights.'],
        ['Professional diligence: ', 'Treating every case with the same care and responsibility, and tracking documents and court filings thoroughly.'],
      ]),
      p(
        'I advise individual clients and businesses, with a focus on employment law, family law, real estate and tenancy law, enforcement law and commercial disputes, providing preventive legal advice and representation in court.',
      ),
    ),
  },
}
