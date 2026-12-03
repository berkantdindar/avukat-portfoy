/**
 * Home page "Çalışma anlayışı" content per language, written impersonally (no first-person quote).
 * Used by the seed and by scripts/update-content.ts so both stay in step.
 */
import type { Locale } from '../i18n/config'

type Approach = {
  approachTitle: string
  statement: string
  principles: { title: string; text: string }[]
}

export const APPROACH: Record<Locale, Approach> = {
  tr: {
    approachTitle: 'Analitik strateji, şeffaf temsil',
    statement:
      'Her uyuşmazlığın kendine özgü dinamikleri vardır. Bu nedenle standart kalıplar yerine dosyaya özgü bir strateji kurulur; dava öncesi risk analizinden arabuluculuğa, yargılamadan kararın icrasına kadar her aşama titizlikle takip edilir.',
    principles: [
      {
        title: 'Analitik ve güncel yaklaşım',
        text: 'Değişen mevzuat ile Yargıtay ve Anayasa Mahkemesi kararları yakından izlenir; doğru hukuki adım zamanında atılır.',
      },
      {
        title: 'Şeffaf iletişim',
        text: 'Süreç sade bir dille anlatılır, soru işareti bırakılmaz; dosyanın durumu her aşamada düzenli olarak paylaşılır.',
      },
      {
        title: 'Çözüm odaklılık',
        text: 'Gereksiz zaman ve hak kayıplarını önlemek için dava ve arabuluculuk yolları birlikte değerlendirilir.',
      },
      {
        title: 'Mesleki titizlik',
        text: 'Her dosyaya aynı özen ve sorumlulukla yaklaşılır; evrak ve UYAP takibi eksiksiz yürütülür.',
      },
    ],
  },
  en: {
    approachTitle: 'Strategy grounded in analysis',
    statement:
      'Every dispute has its own dynamics. Instead of standard templates, a strategy specific to each case is built, and every stage — from pre-litigation risk analysis to mediation, from trial to enforcement — is followed with care.',
    principles: [
      {
        title: 'Analytical, up-to-date approach',
        text: 'Changes in legislation and case law are followed closely, so the right step is taken on time.',
      },
      {
        title: 'Transparent communication',
        text: 'The process is explained in plain language and the case status is shared at every stage.',
      },
      {
        title: 'Solution-oriented',
        text: 'Litigation and mediation are weighed together to avoid unnecessary loss of time and rights.',
      },
      {
        title: 'Professional diligence',
        text: 'Every case receives the same care and responsibility; documents and court filings are tracked thoroughly.',
      },
    ],
  },
}
