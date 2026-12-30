import type { SitePost } from '@/lib/site-connector'
import { getPostTaskKey, getPostImages } from '@/lib/task-data'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { toPlainText } from '@/editable/cards/PostCards'
import type { FeedItem } from '@/editable/data/feed-types'

/*
  Turns backend posts into the small, serialisable items the UI renders.
  Everything shown on a card comes from the post itself: nothing is invented
  when a field is missing, the card simply leaves it out.
*/

const contentOf = (post: SitePost) =>
  post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

const isPublished = (post: SitePost) => {
  const status = text((post as { status?: unknown }).status).toUpperCase()
  return !status || status === 'PUBLISHED'
}

export function categoryName(value: string) {
  const slug = normalizeCategory(value)
  return CATEGORY_OPTIONS.find((item) => item.slug === slug)?.name || value
}

function readMinutes(post: SitePost) {
  const content = contentOf(post)
  const body = toPlainText(text(content.body) || text(content.description) || text(content.details) || post.summary || '')
  if (!body) return 0
  return Math.max(1, Math.round(body.split(/\s+/).length / 200))
}

export function toFeedItem(post: SitePost, fallbackTask?: TaskKey): FeedItem | null {
  const task = getPostTaskKey(post) || fallbackTask
  // An explicit fallback means the caller is that type's own page, so honour it even when the type is off.
  const config = SITE_CONFIG.tasks.find((item) => item.key === task && (item.enabled || item.key === fallbackTask))
  if (!config || !post.slug || !isPublished(post)) return null
  const content = contentOf(post)
  const category = text(content.category)
  const location = text(content.location) || text(content.city) || text(content.address)
  const minutes = readMinutes(post)
  const excerpt = toPlainText(post.summary || text(content.description) || text(content.excerpt) || text(content.body))
  return {
    id: post.id || post.slug,
    task: config.key,
    taskLabel: config.label,
    title: post.title,
    href: `${config.route}/${post.slug}`,
    image: getPostImages(post)[0] || text(content.featuredImage) || text(content.thumbnail) || '',
    category: category ? categoryName(category) : '',
    author: text(post.authorName),
    excerpt: excerpt.length > 160 ? `${excerpt.slice(0, 160).trim()}…` : excerpt,
    meta: [config.key === 'listing' ? location : '', minutes ? `${minutes} min read` : ''].filter(Boolean),
  }
}
