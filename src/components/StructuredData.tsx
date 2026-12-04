/*
 * schema.org structured data. It tells search engines, in a machine-readable form, who the
 * lawyer is, where the office is and how pages relate (breadcrumbs, articles), which helps
 * local search results and rich snippets.
 */
import { getLocale, getT, href } from '@/i18n/server'
import { fullName, lawyerTitle, resolveImage } from '@/lib/payload'
import {
  absoluteUrl,
  jsonLd,
  OFFICE_ID,
  PERSON_ID,
  postalAddress,
  profileLinks,
  weekdayHours,
  WEBSITE_ID,
} from '@/lib/seo'
import type { Post, PracticeArea, SiteSetting } from '@/payload-types'

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
}

/** The website, the law office and the lawyer, linked by @id; rendered on every page. */
export function SiteJsonLd({ settings, practiceAreas }: { settings: SiteSetting; practiceAreas: PracticeArea[] }) {
  const t = getT()
  const photo = resolveImage(settings.photo, 'card')
  const sameAs = profileLinks(settings)
  const home = absoluteUrl(href('/'))

  const office = {
    '@type': 'LegalService',
    '@id': OFFICE_ID,
    name: lawyerTitle(settings),
    url: home,
    logo: absoluteUrl('/apple-touch-icon.png'),
    image: photo ? absoluteUrl(photo.url) : absoluteUrl('/apple-touch-icon.png'),
    ...(settings.heroText && { description: settings.heroText }),
    ...(settings.phone && { telephone: settings.phone }),
    ...(settings.email && { email: settings.email }),
    address: postalAddress(settings.address, settings.city),
    ...(settings.city && { areaServed: { '@type': 'City', name: settings.city } }),
    ...(settings.mapUrl && { hasMap: settings.mapUrl }),
    openingHoursSpecification: weekdayHours(settings.workingHours),
    knowsAbout: practiceAreas.map((a) => a.title),
    founder: { '@id': PERSON_ID },
    ...(sameAs.length && { sameAs }),
  }

  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: fullName(settings),
    honorificPrefix: t.common.honorific,
    jobTitle: t.common.lawyer,
    url: absoluteUrl(href('/hakkimda')),
    ...(photo && { image: absoluteUrl(photo.url) }),
    worksFor: { '@id': OFFICE_ID },
    ...(settings.bar && { memberOf: { '@type': 'Organization', name: settings.bar } }),
    ...(sameAs.length && { sameAs }),
  }

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: home,
    name: lawyerTitle(settings),
    inLanguage: getLocale(),
    publisher: { '@id': OFFICE_ID },
  }

  return <JsonLd data={{ '@context': 'https://schema.org', '@graph': [website, office, person] }} />
}

/** Breadcrumb trail as structured data (Google shows it instead of the raw address). */
export function BreadcrumbJsonLd({ trail }: { trail: { href?: string; label: string }[] }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.label,
          ...(c.href && i < trail.length - 1 && { item: absoluteUrl(c.href) }),
        })),
      }}
    />
  )
}

/** A post as an article written by the lawyer. */
export function ArticleJsonLd({ post, url, description }: { post: Post; url: string; description?: string }) {
  const cover = resolveImage(post.coverImage, 'wide')
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': post.type === 'article' ? 'Article' : 'BlogPosting',
        headline: post.title,
        ...(description && { description }),
        url: absoluteUrl(url),
        mainEntityOfPage: absoluteUrl(url),
        inLanguage: getLocale(),
        ...(post.publishedAt && { datePublished: post.publishedAt }),
        dateModified: post.updatedAt,
        ...(cover && { image: absoluteUrl(cover.url) }),
        ...(typeof post.category === 'object' && post.category && { articleSection: post.category.name }),
        author: { '@id': PERSON_ID },
        publisher: { '@id': OFFICE_ID },
        isPartOf: { '@id': WEBSITE_ID },
      }}
    />
  )
}
