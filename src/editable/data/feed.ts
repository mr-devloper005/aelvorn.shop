import { cache } from 'react'
import { fetchSiteFeed } from '@/lib/site-connector'
import { SITE_CONFIG } from '@/lib/site-config'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { toFeedItem } from '@/editable/data/feed-item'
import type { FeedAuthor, FeedCategory, FeedItem } from '@/editable/data/feed-types'

const enabledTasks = SITE_CONFIG.tasks.filter((task) => task.enabled)

const unique = (items: Array<FeedItem | null>) =>
  Array.from(new Map(items.filter((item): item is FeedItem => Boolean(item)).map((item) => [item.href, item])).values())

/** Latest posts for every enabled content type, one request per type. */
export const getTaskFeeds = cache(async () =>
  Promise.all(
    enabledTasks.map(async (task) => {
      const feed = await fetchSiteFeed(30, { task: task.contentType, timeoutMs: 5000 })
      const items = unique((feed?.posts || []).map((post) => toFeedItem(post, task.key))).filter((item) => item.task === task.key)
      return { key: task.key, label: task.label, route: task.route, total: feed?.pagination?.total ?? items.length, items, order: feed?.posts || [] }
    }),
  ),
)

/** Newest first across all content types. */
export const getLatestItems = cache(async () => {
  const feeds = await getTaskFeeds()
  const dated = feeds.flatMap(({ key, order }) =>
    order.map((post) => ({ item: toFeedItem(post, key), at: Date.parse(post.publishedAt || post.createdAt || '') || 0 })),
  )
  return unique(dated.sort((a, b) => b.at - a.at).map(({ item }) => item))
})

const authorsFrom = (items: FeedItem[]): FeedAuthor[] => {
  const counts = new Map<string, number>()
  for (const { author } of items) if (author) counts.set(author, (counts.get(author) || 0) + 1)
  return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 6)
}

/** Categories that really have posts; the site taxonomy is the fallback while the feed is empty. */
export const getCategories = cache(async (): Promise<FeedCategory[]> => {
  const names = Array.from(new Set((await getLatestItems()).map((item) => item.category).filter(Boolean)))
  if (!names.length) return CATEGORY_OPTIONS.slice(0, 8)
  return names.map((name) => ({ name, slug: normalizeCategory(name) }))
})

export type ShellData = { authors: FeedAuthor[]; weekly: FeedItem[]; weeklyIsRecent: boolean }

/** Data for the frame around every page: contributor rail, bell count and side panel. */
export const getShellData = cache(async (): Promise<ShellData> => {
  const [latest, week] = await Promise.all([getLatestItems(), fetchSiteFeed(12, { toDays: 7, timeoutMs: 5000 })])
  const recent = unique((week?.posts || []).map((post) => toFeedItem(post)))
  return {
    authors: authorsFrom(latest),
    weekly: (recent.length ? recent : latest).slice(0, 8),
    weeklyIsRecent: recent.length > 0,
  }
})
