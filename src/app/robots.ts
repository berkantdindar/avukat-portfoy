/*
 * /robots.txt: the site is open to search engines; the panel and the API are not.
 * On the panel's own address (ADMIN_HOST) everything is closed.
 */
import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'

import { SITE_URL } from '@/lib/seo'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = ((await headers()).get('host') ?? '').split(':')[0].toLowerCase()
  if (process.env.ADMIN_HOST && host === process.env.ADMIN_HOST.toLowerCase()) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/api/media/file/'],
      disallow: ['/admin', '/api/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
