import { ArrowLeft } from 'lucide-react'

import { PASSWORD_HELP } from '@/collections/Users'

import { siteUrl } from './siteUrl'

/*
 * Under the sign-in form (admin.components.afterLogin):
 * - in place of Payload's "forgot password" link (hidden in custom.scss): the site sends no e-mail,
 *   so a forgotten password is renewed by the site manager. PANEL_PASSWORD_HELP (optional) adds
 *   how to reach them, e.g. "WhatsApp: 0555 000 00 00";
 * - the card's footer: back to the public site.
 */
export async function LoginHelp() {
  const contact = process.env.PANEL_PASSWORD_HELP?.trim()
  return (
    <>
      <p className="login-help">
        {PASSWORD_HELP}
        {contact && (
          <>
            <br />
            <strong>{contact}</strong>
          </>
        )}
      </p>
      <footer className="login-footer">
        <a href={await siteUrl()} className="login-footer__back">
          <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
          Siteye dön
        </a>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </>
  )
}
