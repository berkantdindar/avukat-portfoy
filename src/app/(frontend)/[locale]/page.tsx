import {
  ArrowRight,
  CalendarCheck,
  Clock,
  FileSearch,
  MapPin,
  MessagesSquare,
  Phone,
  Route,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'

import { AppointmentStrip } from '@/components/AppointmentStrip'
import { PostCard, PracticeAreaGrid } from '@/components/Cards'
import { ContactBand } from '@/components/ContactBand'
import { FaqList } from '@/components/FaqList'
import type { Faq, Press } from '@/payload-types'
import { PressHeadlines } from '@/components/PressList'
import { LadyJustice, Ornament } from '@/components/Ornaments'
import { FramedPortrait, HeroPortrait } from '@/components/Portrait'
import { alternates, getT, href, resolveLocale } from '@/i18n/server'
import {
  getFaqs,
  getPosts,
  getPress,
  getPracticeAreas,
  getSiteSettings,
  lawyerTitle,
  mapsPlaceUrl,
  officeArea,
  resolveImage,
  telHref,
  upperTR,
} from '@/lib/payload'

export const revalidate = 3600

const PRINCIPLE_ICONS = [FileSearch, MessagesSquare, Route, ShieldCheck]

type Props = { params: Promise<{ locale: string }> }

/** Practice-area cards on the home page; the remaining areas are listed as links below them. */
const HOME_AREA_CARDS = 6

/*
 * Home page sections: items ticked "Ana sayfada göster" in the panel come first; the remaining
 * places are filled by the rules below, so with nothing ticked the sections fill themselves.
 */
const HOME_FAQS = 5
const HOME_PRESS = 3
/** News published this close to an already chosen item is taken to cover the same event. */
const SAME_EVENT_DAYS = 5

/** Ticked items first, then the automatic choice (without repeats), cut to the section size. */
const ticked = <T extends { id: number }>(selected: T[], automatic: T[], count: number) =>
  [...selected, ...automatic.filter((item) => !selected.some((s) => s.id === item.id))].slice(
    0,
    count,
  )

/** Questions: ticked ones (in their order), then two general ones and the first question of each area. */
const pickHomeFaqs = (faqs: Faq[]) => {
  const seenAreas = new Set<number>()
  const perArea = faqs.filter((faq) => {
    const areaId = typeof faq.practiceArea === 'object' ? faq.practiceArea?.id : faq.practiceArea
    if (!areaId || seenAreas.has(areaId)) return false
    seenAreas.add(areaId)
    return true
  })
  const automatic = [...faqs.filter((faq) => !faq.practiceArea).slice(0, 2), ...perArea]
  return ticked(
    faqs.filter((faq) => faq.showOnHome),
    automatic,
    HOME_FAQS,
  )
}

/** "ŞENYOL", "Şenyol", "Senyol" → "senyol", so the lawyer's name is found however it is written. */
const plain = (text: string | null | undefined) =>
  (text ?? '').toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i')

/**
 * News: ticked ones first. The remaining places go to news about the lawyer personally — his
 * surname in the headline first (an interview, a programme he was the guest of), then in the
 * summary — and only then to other news, newest first within each group. Of the items about the
 * same event only one is taken.
 */
const pickHomePress = (selected: Press[], recent: Press[], lastName: string | null | undefined) => {
  const surname = plain(lastName)
  const rank = (item: Press) =>
    !surname ? 2 : plain(item.title).includes(surname) ? 0 : plain(item.excerpt).includes(surname) ? 1 : 2
  const byRank = [...recent].sort((a, b) => rank(a) - rank(b)) // stable: newest first within a group
  const chosen = [...selected]
  const days = (a: Press, b: Press) =>
    Math.abs(Date.parse(a.publishedAt) - Date.parse(b.publishedAt)) / 86_400_000
  for (const item of byRank) {
    if (chosen.length >= HOME_PRESS) break
    if (chosen.some((c) => c.id === item.id || days(c, item) < SAME_EVENT_DAYS)) continue
    chosen.push(item)
  }
  return chosen.slice(0, HOME_PRESS)
}

export async function generateMetadata({ params }: Props) {
  await resolveLocale(params)
  return { alternates: alternates('/') }
}

export default async function HomePage({ params }: Props) {
  await resolveLocale(params)
  const t = getT()
  const [settings, practiceAreas, latestPosts, homePosts, recentPress, homePress, faqs] =
    await Promise.all([
      getSiteSettings(),
      getPracticeAreas(),
      getPosts({ limit: 3 }).then((r) => r.docs),
      getPosts({ limit: 3, onHome: true }).then((r) => r.docs),
      getPress({ limit: 20 }).then((r) => r.docs),
      getPress({ limit: HOME_PRESS, onHome: true }).then((r) => r.docs),
      getFaqs().then(pickHomeFaqs),
    ])
  const press = pickHomePress(homePress, recentPress, settings.lastName)
  // with press coverage the section is split: two articles on the left, headlines on the right
  const posts = ticked(homePosts, latestPosts, press.length > 0 ? 2 : 3)

  const principles = settings.principles ?? []
  const career = settings.career?.slice(0, 4) ?? []
  const officeCity = officeArea(settings.address)
  const mapUrl = mapsPlaceUrl(settings)
  const hasPhoto = Boolean(resolveImage(settings.photo))

  return (
    <>
      {/* ------------------------------------------------ Hero (full width) */}
      <section className="hero">
        <LadyJustice className="hero__watermark" />
        <div className={`container hero__grid${hasPhoto ? ' hero__grid--photo' : ''}`}>
          <div className="hero__content">
            <span className="overline">{settings.bar || t.common.lawyer}</span>
            <h1>
              <span className="hero__honorific">{t.common.honorific}</span> {settings.firstName}{' '}
              <span className="hero__surname">{upperTR(settings.lastName)}</span>
            </h1>
            <Ornament />
            {settings.heroText && <p className="hero__text">{settings.heroText}</p>}
            <div className="hero__actions">
              <Link href={href('/iletisim')} className="btn btn--gold">
                <CalendarCheck size={17} aria-hidden="true" /> {t.common.appointment}
              </Link>
              {settings.phone && (
                <a href={telHref(settings.phone)} className="btn btn--outline-light">
                  <Phone size={16} aria-hidden="true" /> {settings.phone}
                </a>
              )}
            </div>
            {(officeCity || settings.workingHours) && (
              <ul className="hero__info">
                {officeCity && (
                  <li>
                    <MapPin size={16} aria-hidden="true" />
                    {mapUrl ? (
                      <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                        {t.contact.mapTitle}
                      </a>
                    ) : (
                      officeCity
                    )}
                  </li>
                )}
                <li>
                  <MessagesSquare size={16} aria-hidden="true" />
                  {t.hero.meetings}
                </li>
              </ul>
            )}
          </div>
          {hasPhoto && (
            <>
              <div className="hero__divider" aria-hidden="true">
                <i />
              </div>
              <HeroPortrait settings={settings} />
            </>
          )}
        </div>
      </section>

      {/* ---------------------------------------------------- Practice areas */}
      {practiceAreas.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <div className="section-head section-head--center">
              <span className="overline">{t.home.areasOverline}</span>
              <h2 className="section-title">{t.home.areasTitle}</h2>
              <Ornament center />
            </div>
            <PracticeAreaGrid areas={practiceAreas.slice(0, HOME_AREA_CARDS)} />
            {practiceAreas.length > HOME_AREA_CARDS && (
              <nav className="areas-more" aria-label={t.areas.otherAreas}>
                <ul>
                  {practiceAreas.slice(HOME_AREA_CARDS).map((area) => (
                    <li key={area.id}>
                      <Link href={href(`/calisma-alanlari/${area.slug}`)}>{area.title}</Link>
                    </li>
                  ))}
                  <li className="areas-more__all">
                    <Link href={href('/calisma-alanlari')} className="text-link">
                      {t.areas.allAreas} ({practiceAreas.length}){' '}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </nav>
            )}
          </div>
        </section>
      )}

      {/* appointment strip: its own band so the practice-area section fits one screen */}
      <section className="section section--paper section--flush-top">
        <div className="container">
          <AppointmentStrip settings={settings} />
        </div>
      </section>

      {/* -------------------------------------------------------------- About */}
      {(settings.aboutShort || career.length > 0) && (
        <section className="section">
          <div className="container about">
            <div>
              <FramedPortrait settings={settings} />
            </div>
            <div className="about__body">
              <span className="overline">{t.home.aboutOverline}</span>
              <h2>{lawyerTitle(settings)}</h2>
              {settings.bar && <p className="about__credentials">{settings.bar}</p>}
              <Ornament />
              {settings.aboutShort && <p className="about__text">{settings.aboutShort}</p>}
              {career.length > 0 && (
                <ul className="timeline">
                  {career.map((row) => (
                    <li key={row.id}>
                      <span className="timeline__year">{row.year}</span>
                      {row.description}
                    </li>
                  ))}
                </ul>
              )}
              <div className="about__actions">
                <Link href={href('/hakkimda')} className="btn btn--navy">
                  {t.home.biography} <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href={href('/iletisim')} className="btn btn--outline">
                  <CalendarCheck size={16} aria-hidden="true" /> {t.common.appointment}
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ----------------------------------------------- Approach / principles */}
      {(settings.approachTitle || settings.statement || principles.length > 0) && (
        <section className="section section--navy">
          <div className="container approach">
            <LadyJustice className="approach__watermark" />
            <div>
              <span className="overline">{t.home.approachOverline}</span>
              {settings.approachTitle && (
                <h2 className="approach__title">{settings.approachTitle}</h2>
              )}
              <Ornament />
              {settings.statement && <p className="approach__text">{settings.statement}</p>}
              <Link href={href('/iletisim')} className="btn btn--outline-gold approach__cta">
                <CalendarCheck size={16} aria-hidden="true" /> {t.common.appointment}
              </Link>
            </div>
            {principles.length > 0 && (
              <div className="principles">
                {principles.map((item, i) => {
                  const Icon = PRINCIPLE_ICONS[i % PRINCIPLE_ICONS.length]
                  return (
                    <div key={item.id ?? i} className="principle">
                      <span className="principle__icon">
                        <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        {item.text && <p>{item.text}</p>}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ------------------------------------------- Publications and press */}
      {(posts.length > 0 || press.length > 0) && (
        <section className="section section--paper">
          <div
            className={`container media-split${posts.length > 0 && press.length > 0 ? '' : ' media-split--single'}`}
          >
            {posts.length > 0 && (
              <div className="media-split__posts">
                <div className="section-head">
                  <div>
                    <span className="overline">{t.home.publicationsOverline}</span>
                    <h2 className="section-title">{t.home.publicationsTitle}</h2>
                  </div>
                  <Link href={href('/blog')} className="text-link">
                    {t.home.allPublications} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid--3">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
            )}
            {posts.length > 0 && press.length > 0 && (
              <div className="media-split__divider" aria-hidden="true">
                <i />
              </div>
            )}
            {press.length > 0 && (
              <div className="media-split__press">
                <div className="section-head">
                  <div>
                    <span className="overline">{t.home.pressOverline}</span>
                    <h2 className="section-title">{t.home.pressTitle}</h2>
                  </div>
                </div>
                <PressHeadlines items={press} />
                <Link href={href('/basinda')} className="text-link media-split__more">
                  {t.home.allPress} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- FAQ */}
      {faqs.length > 0 && (
        <section className="section">
          <div className="container faq-split">
            <div className="faq-split__aside">
              <span className="overline">{t.home.faqOverline}</span>
              <h2 className="section-title">{t.home.faqTitle}</h2>
              <p className="section-lead">{t.home.faqLead}</p>
              <div className="ask-card">
                <h3>{t.home.askTitle}</h3>
                <p>{t.home.askText}</p>
                {settings.phone && (
                  <a className="ask-card__phone" href={telHref(settings.phone)}>
                    <Phone size={20} aria-hidden="true" /> {settings.phone}
                  </a>
                )}
                <div>
                  <Link href={href('/iletisim')} className="btn btn--gold btn--sm">
                    <CalendarCheck size={15} aria-hidden="true" /> {t.common.appointment}
                  </Link>
                </div>
              </div>
            </div>
            <div>
              <FaqList faqs={faqs} />
              <div style={{ marginTop: 32 }}>
                <Link href={href('/sss')} className="text-link">
                  {t.home.allQuestions} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <ContactBand settings={settings} />
    </>
  )
}
