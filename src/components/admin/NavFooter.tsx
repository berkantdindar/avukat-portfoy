import type { ServerProps } from 'payload'

import { NavItem } from './DashboardLink'
import { siteUrl } from './siteUrl'

/*
 * Bottom of the side menu (admin.components.afterNavLinks): the public site, the signed-in
 * user's account and sign-out, written out instead of Payload's lone sign-out icon.
 */
export async function NavFooter({ payload }: Partial<ServerProps>) {
  const admin = payload?.config.routes.admin ?? '/admin'
  const { account, logout } = payload?.config.admin.routes ?? { account: '/account', logout: '/logout' }
  return (
    <div className="nav-footer">
      <NavItem href={await siteUrl()} label="Siteyi görüntüle" id="nav-site" external />
      <NavItem href={`${admin}${account}`} label="Hesabım" id="nav-account" />
      <NavItem href={`${admin}${logout}`} label="Çıkış yap" id="nav-logout" />
    </div>
  )
}
