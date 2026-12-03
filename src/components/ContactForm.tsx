'use client'

import { Lock, Mail } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'

import type { Dictionary } from '@/i18n/dictionaries'

import { WhatsAppIcon } from './WhatsAppIcon'

type Props = {
  /** WhatsApp number as digits (e.g. 905320000000); without it the form falls back to e-mail */
  whatsapp: string | null
  email: string | null
  topics: string[]
  labels: Dictionary['contact']['form']
  emailSubject: string
  /** the privacy notice (KVKK) page */
  privacyHref: string
}

/**
 * Contact form that sends nothing to the server: on submit it composes the message and opens
 * WhatsApp (or the visitor's e-mail app) with it filled in, so the visitor sends it themselves.
 */
export function ContactForm({ whatsapp, email, topics, labels, emailSubject, privacyHref }: Props) {
  const id = useId()
  const [meeting, setMeeting] = useState('')
  const viaWhatsApp = Boolean(whatsapp)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const name = value('name')
    const phone = value('phone')
    const topic = value('topic')
    const message = value('message')

    const text = [
      labels.greeting,
      '',
      `${labels.name}: ${name}`,
      ...(phone ? [`${labels.phone}: ${phone}`] : []),
      ...(topic ? [`${labels.topic}: ${topic}`] : []),
      ...(meeting ? [`${labels.meeting}: ${meeting}`] : []),
      '',
      message,
    ].join('\n')

    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    } else if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(text)}`
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="contact-form__head">
        <span className="contact-form__badge" aria-hidden="true">
          {viaWhatsApp ? <WhatsAppIcon size={22} /> : <Mail size={20} strokeWidth={1.6} />}
        </span>
        <h2 className="contact-form__title">{viaWhatsApp ? labels.title : labels.submitEmail}</h2>
      </div>

      <div className="contact-form__grid">
        <div className="field">
          <label htmlFor={`${id}-name`}>{labels.name}</label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" required maxLength={80} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-phone`}>
            {labels.phone} <small>({labels.optional})</small>
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={24} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-topic`}>{labels.topic}</label>
          <select id={`${id}-topic`} name="topic" defaultValue="">
            <option value="">{labels.topicPlaceholder}</option>
            {topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
            <option>{labels.other}</option>
          </select>
        </div>
        <fieldset className="field">
          <legend>{labels.meeting}</legend>
          <div className="pills">
            {labels.meetingOptions.map((option) => (
              <label key={option} className="pill">
                <input
                  type="radio"
                  name="meeting"
                  value={option}
                  checked={meeting === option}
                  onChange={() => setMeeting(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field field--wide">
          <label htmlFor={`${id}-message`}>{labels.message}</label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={3}
            required
            maxLength={1500}
            placeholder={labels.messagePlaceholder}
          />
        </div>
      </div>

      <button type="submit" className="btn btn--gold contact-form__submit">
        {viaWhatsApp ? <WhatsAppIcon size={19} /> : <Mail size={17} aria-hidden="true" />}
        {viaWhatsApp ? labels.submit : labels.submitEmail}
      </button>
      <p className="contact-form__privacy">
        <Lock size={14} aria-hidden="true" />
        <span>
          {viaWhatsApp ? labels.privacy : labels.privacyEmail} <a href={privacyHref}>{labels.privacyLink}</a>
        </span>
      </p>
    </form>
  )
}
