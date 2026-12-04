import {
  ArrowUpRight,
  FileText,
  MessageCircleQuestion,
  Newspaper,
  PenLine,
  Scale,
  Settings,
} from 'lucide-react'
import { siteUrl } from './siteUrl'
import type { ServerProps } from 'payload'

/*
 * Panel home: greeting, quick actions, recently edited content and a content overview.
 * Rendered above Payload's default collection cards (admin.components.beforeDashboard).
 */

type Collection = 'posts' | 'press' | 'faqs' | 'practice-areas'

const CONTENT: { slug: Collection; label: string; titleField: string; icon: typeof FileText }[] = [
  { slug: 'posts', label: 'Yazı', titleField: 'title', icon: FileText },
  { slug: 'press', label: 'Basın haberi', titleField: 'title', icon: Newspaper },
  { slug: 'faqs', label: 'Soru', titleField: 'question', icon: MessageCircleQuestion },
  { slug: 'practice-areas', label: 'Çalışma alanı', titleField: 'title', icon: Scale },
]

const PLURAL: Record<Collection, string> = {
  posts: 'Blog / Makale',
  press: 'Basında',
  faqs: 'Sık sorulan sorular',
  'practice-areas': 'Çalışma alanları',
}

const relative = new Intl.RelativeTimeFormat('tr', { numeric: 'auto' })
function timeAgo(iso: string) {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]
  for (const [unit, size] of steps) {
    if (Math.abs(seconds) >= size) return relative.format(Math.round(seconds / size), unit)
  }
  return 'az önce'
}

type Recent = {
  key: string
  label: string
  title: string
  href: string
  updatedAt: string
  draft: boolean
  icon: typeof FileText
}

export async function Welcome({ payload, user }: ServerProps) {
  const admin = payload.config.routes.admin
  const [site, counts, recentLists] = await Promise.all([
    siteUrl(),
    Promise.all(
      CONTENT.map(({ slug }) => payload.count({ collection: slug }).then((r) => r.totalDocs)),
    ),
    Promise.all(
      CONTENT.map(async ({ slug, label, titleField, icon }) => {
        const { docs } = await payload.find({
          collection: slug,
          locale: 'tr',
          depth: 0,
          limit: 6,
          sort: '-updatedAt',
          draft: slug === 'posts',
        })
        return docs.map((doc): Recent => {
          const record = doc as unknown as Record<string, unknown>
          return {
            key: `${slug}-${doc.id}`,
            label,
            title: String(record[titleField] ?? '(başlıksız)'),
            href: `${admin}/collections/${slug}/${doc.id}`,
            updatedAt: String(record.updatedAt),
            draft: record._status === 'draft',
            icon,
          }
        })
      }),
    ),
  ])
  const recent = recentLists
    .flat()
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6)

  const name = user as { name?: string | null; username?: string | null } | undefined
  const greeting = name?.name?.split(' ')[0] || name?.username

  const actions = [
    {
      href: `${admin}/collections/posts/create`,
      icon: PenLine,
      title: 'Yeni yazı',
      text: 'Makale veya blog',
    },
    {
      href: `${admin}/collections/press/create`,
      icon: Newspaper,
      title: 'Yeni basın haberi',
      text: 'Basında çıkan bir haber',
    },
    {
      href: `${admin}/collections/faqs/create`,
      icon: MessageCircleQuestion,
      title: 'Yeni soru',
      text: 'Sık sorulan sorulara ekleyin',
    },
    {
      href: `${admin}/collections/practice-areas`,
      icon: Scale,
      title: 'Çalışma alanları',
      text: 'Hizmet verilen alanlar',
    },
    {
      href: `${admin}/globals/site-settings`,
      icon: Settings,
      title: 'Site bilgileri',
      text: 'İletişim, hakkımda, ana sayfa',
    },
  ]

  return (
    <section className="welcome">
      <header className="welcome__head">
        <div>
          <p className="welcome__overline">Yönetim paneli</p>
          <h1 className="welcome__title">Hoş geldiniz{greeting ? `, ${greeting}` : ''}</h1>
          <p className="welcome__lead">
            Sitenin bütün içeriği buradan yönetilir. Kaydettiğiniz değişiklikler sitede hemen
            görünür.
          </p>
        </div>
        <a className="welcome__site" href={site} target="_blank" rel="noopener noreferrer">
          Siteyi görüntüle <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>

      <nav className="welcome__actions" aria-label="Hızlı işlemler">
        {actions.map(({ href, icon: Icon, title, text }) => (
          <a key={href} href={href} className="welcome__action">
            <span className="welcome__action-icon">
              <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span>
              <strong>{title}</strong>
              <small>{text}</small>
            </span>
          </a>
        ))}
      </nav>

      <div className="welcome__grid">
        <div className="welcome__card">
          <h2 className="welcome__card-title">Son düzenlenenler</h2>
          {recent.length > 0 ? (
            <ul className="welcome__recent">
              {recent.map(({ key, label, title, href, updatedAt, draft, icon: Icon }) => (
                <li key={key}>
                  <a href={href}>
                    <Icon
                      size={16}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="welcome__recent-icon"
                    />
                    <span className="welcome__recent-title">{title}</span>
                    {draft && <span className="welcome__badge">Taslak</span>}
                    <span className="welcome__recent-meta">
                      {label} · {timeAgo(updatedAt)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="welcome__empty">Henüz içerik eklenmedi.</p>
          )}
        </div>

        <div className="welcome__card">
          <h2 className="welcome__card-title">İçerik özeti</h2>
          <ul className="welcome__stats">
            {CONTENT.map(({ slug, icon: Icon }, i) => (
              <li key={slug}>
                <a href={`${admin}/collections/${slug}`}>
                  <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>{PLURAL[slug]}</span>
                  <strong>{counts[i]}</strong>
                </a>
              </li>
            ))}
          </ul>
          <p className="welcome__hint">
            İngilizce metinler için kaydı açıp sağ üstteki dil seçiminden <b>English</b>’e geçin.
            İngilizcesi girilmeyen yazı ve haberler İngilizce sitede gösterilmez.
          </p>
        </div>
      </div>
    </section>
  )
}
