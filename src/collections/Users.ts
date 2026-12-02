import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Kullanıcı', plural: 'Kullanıcılar' },
  admin: {
    useAsTitle: 'email',
    group: 'Ayarlar',
  },
  auth: {
    maxLoginAttempts: 5, // lock the account after 5 failed attempts
    lockTime: 15 * 60 * 1000, // for 15 minutes
    tokenExpiration: 60 * 60 * 8, // session expires after 8 hours
  },
  fields: [
    { name: 'name', type: 'text', label: 'Ad soyad' },
    // email and password fields are added by Payload
  ],
}
