import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Kullanıcı', plural: 'Kullanıcılar' },
  admin: {
    useAsTitle: 'username',
    defaultColumns: ['username', 'name'],
    group: 'Ayarlar',
  },
  auth: {
    // sign in with a username; the site sends no e-mail, so no address is asked for
    loginWithUsername: { allowEmailLogin: false, requireEmail: false },
    maxLoginAttempts: 5, // lock the account after 5 failed attempts
    lockTime: 15 * 60 * 1000, // for 15 minutes
    tokenExpiration: 60 * 60 * 8, // session expires after 8 hours
  },
  fields: [
    { name: 'name', type: 'text', label: 'Ad soyad' },
    // Payload adds username and password; the optional e-mail field is hidden
    { name: 'email', type: 'email', admin: { hidden: true } },
  ],
}
