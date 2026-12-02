import {
  ArrowRight,
  CalendarCheck,
  Clock,
  FileSearch,
  MapPin,
  MessagesSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'

import { AppointmentStrip } from '@/components/AppointmentStrip'
import { PostCard, PracticeAreaGrid } from '@/components/Cards'
import { ContactBand } from '@/components/ContactBand'
import { FaqList } from '@/components/FaqList'
import { LadyJustice, Ornament } from '@/components/Ornaments'
import { FramedPortrait, HeroPortrait } from '@/components/Portrait'
import {
  getFaqs,
  getPosts,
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

const PRINCIPLE_ICONS = [ShieldCheck, FileSearch, MessagesSquare, ShieldCheck]

export default async function HomePage() {
  const [settings, practiceAreas, posts, faqs] = await Promise.all([
    getSiteSettings(),
    getPracticeAreas(),
    getPosts({ limit: 3 }).then((r) => r.docs),
    getFaqs({ limit: 5 }),
  ])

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
            <span className="overline">{settings.bar || 'Avukat'}</span>
            <h1>
              <span className="hero__honorific">Av.</span> {settings.firstName}{' '}
              <span className="hero__surname">{upperTR(settings.lastName)}</span>
            </h1>
            <Ornament />
            {settings.heroText && <p className="hero__text">{settings.heroText}</p>}
            <div className="hero__actions">
              <Link href="/iletisim" className="btn btn--gold">
                <CalendarCheck size={17} aria-hidden="true" /> Randevu talebi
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
                        {officeCity}
                      </a>
                    ) : (
                      officeCity
                    )}
                  </li>
                )}
                <li>
                  <MessagesSquare size={16} aria-hidden="true" />
                  Yüz yüze veya çevrim içi görüşme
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
              <span className="overline">Çalışma alanları</span>
              <h2 className="section-title">Hukuki hizmet alanları</h2>
              <Ornament center />
            </div>
            <PracticeAreaGrid areas={practiceAreas.slice(0, 6)} />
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
              <span className="overline">Hakkımda</span>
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
                <Link href="/hakkimda" className="btn btn--navy">
                  Özgeçmiş <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/iletisim" className="btn btn--outline">
                  <CalendarCheck size={16} aria-hidden="true" /> Randevu talebi
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ----------------------------------------------- Approach / principles */}
      {(settings.statement || principles.length > 0) && (
        <section className="section section--navy">
          <div className="container approach">
            <LadyJustice className="approach__watermark" />
            <div>
              <span className="overline">Çalışma anlayışı</span>
              {settings.statement && <p className="approach__quote">{settings.statement}</p>}
              <div className="approach__sign">{lawyerTitle(settings)}</div>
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

      {/* ------------------------------------------------------- Publications */}
      {posts.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="overline">Yayınlar</span>
                <h2 className="section-title">Makale ve yazılar</h2>
              </div>
              <Link href="/blog" className="text-link">
                Tüm yayınlar <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid--3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------------- FAQ */}
      {faqs.length > 0 && (
        <section className="section">
          <div className="container faq-split">
            <div className="faq-split__aside">
              <span className="overline">Sıkça sorulan sorular</span>
              <h2 className="section-title">Merak edilenler</h2>
              <p className="section-lead">Hukuki süreçlerle ilgili en sık karşılaşılan sorular.</p>
              <div className="ask-card">
                <h3>Sorunuz burada yok mu?</h3>
                <p>Durumunuza özel sorularınız için doğrudan iletişime geçebilirsiniz.</p>
                {settings.phone && (
                  <a className="ask-card__phone" href={telHref(settings.phone)}>
                    <Phone size={20} aria-hidden="true" /> {settings.phone}
                  </a>
                )}
                <div>
                  <Link href="/iletisim" className="btn btn--gold btn--sm">
                    <CalendarCheck size={15} aria-hidden="true" /> Randevu talebi
                  </Link>
                </div>
              </div>
            </div>
            <div>
              <FaqList faqs={faqs} />
              <div style={{ marginTop: 32 }}>
                <Link href="/sss" className="text-link">
                  Tüm sorular <ArrowRight size={15} aria-hidden="true" />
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
