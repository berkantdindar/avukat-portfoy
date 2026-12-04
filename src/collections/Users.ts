import { APIError, type CollectionConfig } from 'payload'

/** Shown when someone tries to reset a password by e-mail, which the site does not offer. */
export const PASSWORD_HELP =
  'Şifre yenileme e-postayla yapılmıyor. Şifrenizi unuttuysanız site yöneticisine yazın; size yeni bir şifre verilir.'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Kullanıcı', plural: 'Kullanıcılar' },
  admin: {
    useAsTitle: 'username',
    defaultColumns: ['username', 'name'],
    group: false, // off the menu: the signed-in user's account is "Hesabım" at the bottom of the menu
  },
  auth: {
    // sign in with a username; the site sends no e-mail, so no address is asked for
    loginWithUsername: { allowEmailLogin: false, requireEmail: false },
    maxLoginAttempts: 5, // lock the account after 5 failed attempts
    lockTime: 15 * 60 * 1000, // for 15 minutes
    tokenExpiration: 60 * 60 * 8, // session expires after 8 hours
  },
  hooks: {
    // no e-mail password reset: a new password is set by the site manager (scripts/set-password.ts)
    beforeOperation: [
      ({ operation }) => {
        if (operation === 'forgotPassword') throw new APIError(PASSWORD_HELP, 403, null, true)
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', label: 'Ad soyad' },
    // Payload adds username and password; the optional e-mail field is hidden
    { name: 'email', type: 'email', admin: { hidden: true } },
  ],
}
