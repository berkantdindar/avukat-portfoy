/**
 * Practice areas, based on the digital strategy report (Dec 2026).
 * Used by the seed and by scripts/update-practice-areas.ts so both stay in step.
 * `icon` keys must match the options in src/collections/PracticeAreas.ts.
 */
import { doc, h, p, ul } from './lexical'

type AreaIcon = 'briefcase' | 'family' | 'house' | 'file' | 'landmark' | 'handshake'

export const PRACTICE_AREAS: { title: string; icon: AreaIcon; summary: string; content: ReturnType<typeof doc> }[] = [
  {
    title: 'İş Hukuku',
    icon: 'briefcase',
    summary: 'Kıdem tazminatı, işçilik alacakları ve zorunlu arabuluculuk.',
    content: doc(
      p(
        'İş hukuku, işçi ile işveren arasındaki ilişkileri ve bu ilişkiden doğan hak ve yükümlülükleri düzenler. İşçilik alacağı ve işe iade taleplerinde dava açılmadan önce arabulucuya başvurmak zorunlu olduğundan, sürecin en baştan doğru kurgulanması önem taşır.',
      ),
      h('h2', 'Başlıca konular'),
      ul([
        'Kıdem ve ihbar tazminatı',
        'Yıllık izin, fazla mesai ve ücret alacakları',
        'İşe iade davaları',
        'Zorunlu arabuluculuk görüşmeleri',
        'İş sözleşmelerinin hazırlanması ve incelenmesi',
      ]),
    ),
  },
  {
    title: 'Aile Hukuku',
    icon: 'family',
    summary: 'Boşanma, velayet, nafaka artırımı ve kaldırılması davaları.',
    content: doc(
      p(
        'Aile hukuku; evlilik birliğinin kurulması, sürdürülmesi ve sona ermesiyle ilgili hukuki ilişkileri kapsar. Kişisel ve hassas nitelikteki bu süreçler gizlilik ve özen içinde yürütülür.',
      ),
      h('h2', 'Başlıca konular'),
      ul([
        'Anlaşmalı ve çekişmeli boşanma',
        'Velayet ve kişisel ilişki tesisi',
        'Nafaka artırımı, azaltılması ve kaldırılması',
        'Mal rejiminin tasfiyesi',
        'Boşanma protokollerinin hazırlanması',
      ]),
    ),
  },
  {
    title: 'Kira ve Gayrimenkul Hukuku',
    icon: 'house',
    summary: 'Kira tespiti, tahliye, tapu iptali ve tescil davaları.',
    content: doc(
      p(
        'Kira ve gayrimenkul hukuku, taşınmazlara ilişkin hak ve yükümlülükleri düzenler. Kiracı ve kiraya veren arasındaki uyuşmazlıklardan tapu davalarına kadar geniş bir alanı kapsar.',
      ),
      h('h2', 'Başlıca konular'),
      ul([
        'Kira tespit ve uyarlama davaları',
        'Tahliye davaları',
        'Kira sözleşmelerinin hazırlanması',
        'Tapu iptali ve tescil davaları',
        'Ortaklığın giderilmesi (izale-i şuyu)',
      ]),
    ),
  },
  {
    title: 'İcra ve İflas Hukuku',
    icon: 'file',
    summary: 'İcra takipleri, itiraz süreçleri ve alacakların tahsili.',
    content: doc(
      p(
        'İcra ve iflas hukuku, alacakların devlet gücüyle tahsil edilmesini sağlayan yolları düzenler. Takibin doğru başlatılması ve sürelerin kaçırılmaması, sürecin sağlıklı ilerlemesi için belirleyicidir.',
      ),
      h('h2', 'Başlıca konular'),
      ul([
        'İlamlı ve ilamsız icra takipleri',
        'İtirazın iptali ve itirazın kaldırılması davaları',
        'Menfi tespit ve istirdat davaları',
        'Haciz ve satış işlemlerinin takibi',
        'Tazminat alacaklarının tahsili',
      ]),
    ),
  },
  {
    title: 'Ticaret Hukuku',
    icon: 'landmark',
    summary: 'Ticari sözleşmeler, ortaklık uyuşmazlıkları ve ticari alacaklar.',
    content: doc(
      p(
        'Ticaret hukuku, tacirler ve şirketler arasındaki ilişkileri düzenler. Ticari hayatın gerektirdiği sözleşme ve uyuşmazlık süreçlerinde danışmanlık ve dava takibi hizmeti sunulur.',
      ),
      h('h2', 'Başlıca konular'),
      ul([
        'Ticari sözleşmelerin hazırlanması ve incelenmesi',
        'Şirket kuruluşu ve ortaklık uyuşmazlıkları',
        'Ticari alacak davaları',
        'Ticari uyuşmazlıklarda arabuluculuk',
      ]),
    ),
  },
  {
    title: 'Hukuki Danışmanlık',
    icon: 'handshake',
    summary: 'Dava öncesi risk analizi ve önleyici hukuki danışmanlık.',
    content: doc(
      p(
        'Pek çok hukuki sorun, doğru zamanda alınan bir görüşle dava aşamasına gelmeden çözülebilir. Bireysel müvekkillere ve kurumsal yapılara, olası riskleri önceden belirlemeye yönelik danışmanlık hizmeti verilir.',
      ),
      h('h2', 'Başlıca konular'),
      ul([
        'Dava öncesi risk analizi',
        'Sözleşmelerin hazırlanması ve incelenmesi',
        'Kurumsal yapılara düzenli hukuki danışmanlık',
        'Hukuki görüş ve ihtarname hazırlanması',
      ]),
    ),
  },
]

type AreaText = { title: string; summary: string; content: ReturnType<typeof doc> }

/** English texts, in the same order as PRACTICE_AREAS. */
export const PRACTICE_AREAS_EN: AreaText[] = [
  {
    title: 'Employment Law',
    summary: 'Severance pay, employee receivables and mandatory mediation.',
    content: doc(
      p(
        'Employment law governs the relationship between employers and employees and the rights and obligations that arise from it. Since mediation is mandatory before filing claims for employee receivables or reinstatement, getting the process right from the outset matters.',
      ),
      h('h2', 'Main topics'),
      ul([
        'Severance and notice pay',
        'Annual leave, overtime and wage receivables',
        'Reinstatement claims',
        'Mandatory mediation meetings',
        'Drafting and reviewing employment contracts',
      ]),
    ),
  },
  {
    title: 'Family Law',
    summary: 'Divorce, custody, and increase or termination of alimony.',
    content: doc(
      p(
        'Family law covers the legal relationships arising from the formation, continuation and end of a marriage. These personal and sensitive matters are handled with discretion and care.',
      ),
      h('h2', 'Main topics'),
      ul([
        'Uncontested and contested divorce',
        'Custody and visitation rights',
        'Increase, reduction and termination of alimony',
        'Division of marital property',
        'Drafting divorce settlement agreements',
      ]),
    ),
  },
  {
    title: 'Real Estate & Tenancy Law',
    summary: 'Rent determination, eviction, and title deed disputes.',
    content: doc(
      p(
        'Real estate and tenancy law governs rights and obligations relating to immovable property, from disputes between landlords and tenants to title deed cases.',
      ),
      h('h2', 'Main topics'),
      ul([
        'Rent determination and adjustment cases',
        'Eviction cases',
        'Drafting lease agreements',
        'Title deed cancellation and registration cases',
        'Partition of jointly owned property',
      ]),
    ),
  },
  {
    title: 'Enforcement & Bankruptcy',
    summary: 'Enforcement proceedings, objections and debt recovery.',
    content: doc(
      p(
        'Enforcement and bankruptcy law sets out how receivables are collected with the authority of the state. Starting proceedings correctly and meeting every deadline is decisive for a smooth process.',
      ),
      h('h2', 'Main topics'),
      ul([
        'Enforcement proceedings with or without a court judgment',
        'Actions to annul or set aside objections',
        'Negative declaratory and restitution actions',
        'Attachment and sale procedures',
        'Collection of compensation claims',
      ]),
    ),
  },
  {
    title: 'Commercial Law',
    summary: 'Commercial contracts, shareholder disputes and trade receivables.',
    content: doc(
      p(
        'Commercial law governs relationships between merchants and companies. Advice and representation are provided on the contracts and disputes that business life involves.',
      ),
      h('h2', 'Main topics'),
      ul([
        'Drafting and reviewing commercial contracts',
        'Company formation and shareholder disputes',
        'Commercial receivables cases',
        'Mediation in commercial disputes',
      ]),
    ),
  },
  {
    title: 'Legal Consultancy',
    summary: 'Pre-litigation risk analysis and preventive legal advice.',
    content: doc(
      p(
        'Many legal problems can be resolved before they reach court with advice obtained at the right time. Individual clients and businesses receive advice aimed at identifying potential risks in advance.',
      ),
      h('h2', 'Main topics'),
      ul([
        'Pre-litigation risk analysis',
        'Drafting and reviewing contracts',
        'Ongoing legal advice for businesses',
        'Legal opinions and formal notices',
      ]),
    ),
  },
]
