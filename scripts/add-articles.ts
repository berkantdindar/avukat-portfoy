/**
 * Publishes the articles in src/content/articles.ts (Turkish): creates each one, or updates
 * the post with the same slug. Other posts are left alone.
 * Run with: npx payload run scripts/add-articles.ts
 */
import { getPayload } from 'payload'

import { ARTICLES } from '../src/content/articles'
import config from '../src/payload.config'
import { toSlug } from '../src/utilities/slugify'

const payload = await getPayload({ config })

for (const article of ARTICLES) {
  const { docs: categories } = await payload.find({
    collection: 'categories',
    locale: 'tr',
    where: { name: { equals: article.category } },
    limit: 1,
    depth: 0,
  })
  let category = categories[0]
  if (!category) {
    category = await payload.create({
      collection: 'categories',
      locale: 'tr',
      data: { name: article.category, slug: toSlug(article.category) },
    })
    if (article.categoryEn) {
      await payload.update({ collection: 'categories', id: category.id, locale: 'en', data: { name: article.categoryEn } })
    }
    payload.logger.info(`Kategori eklendi: ${article.category}`)
  }

  const data = {
    title: article.title,
    slug: article.slug,
    type: article.type,
    category: category.id,
    excerpt: article.excerpt,
    seo: { title: article.seoTitle, description: article.seoDescription },
    publishedAt: article.publishedAt,
    content: article.content,
    _status: 'published' as const,
  }

  const { docs: existing } = await payload.find({
    collection: 'posts',
    locale: 'tr',
    draft: true,
    where: { slug: { equals: article.slug } },
    limit: 1,
    depth: 0,
  })
  if (existing[0]) {
    await payload.update({ collection: 'posts', id: existing[0].id, locale: 'tr', data })
    payload.logger.info(`Güncellendi: ${article.title}`)
  } else {
    await payload.create({ collection: 'posts', locale: 'tr', data })
    payload.logger.info(`Eklendi: ${article.title}`)
  }
}

process.exit(0)
