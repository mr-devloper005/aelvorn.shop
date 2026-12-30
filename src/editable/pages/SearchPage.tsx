import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { fetchSiteFeed, type SitePost } from '@/lib/site-connector'
import { getPostTaskKey } from '@/lib/task-data'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { SITE_CONFIG } from '@/lib/site-config'
import { EditableMain } from '@/editable/shell/EditableMain'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { FeedEmpty } from '@/editable/cards/FeedCards'
import { FeedGrid } from '@/editable/cards/FeedGrid'
import { toPlainText } from '@/editable/cards/PostCards'
import { SavedList } from '@/editable/components/SavedList'
import { getShellData } from '@/editable/data/feed'
import { toFeedItem } from '@/editable/data/feed-item'
import type { FeedItem } from '@/editable/data/feed-types'
import { pagesContent } from '@/editable/content/pages.content'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

const PAGE_SIZE = 24
const enabledTasks = SITE_CONFIG.tasks.filter((item) => item.enabled)
const lower = (value: unknown) => toPlainText(value).toLowerCase()

function matches(post: SitePost, query: string, category: string) {
  const content = post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const labels = [content.category, ...(Array.isArray(post.tags) ? post.tags : [])].filter((value): value is string => typeof value === 'string')
  if (category && !labels.some((label) => normalizeCategory(label) === category)) return false
  if (!query) return true
  return [post.title, post.authorName, post.summary, content.description, content.body, content.excerpt, content.location, content.address, ...labels].some((value) => lower(value).includes(query))
}

const field = 'h-11 border border-[var(--editable-border)] bg-white px-3.5 text-sm outline-none focus:border-[var(--slot4-accent)]'
const pageLink = 'inline-flex h-11 items-center bg-white px-5 font-medium shadow-[0_1px_2px_rgba(43,42,61,0.08)] hover:text-[var(--slot4-accent)]'

export default async function SearchPage({ searchParams }: { searchParams?: Promise<{ q?: string; category?: string; task?: string; view?: string; page?: string }> }) {
  const resolved = (await searchParams) || {}
  const shell = await getShellData()

  if (resolved.view === 'saved') {
    return (
      <EditableSiteShell data={shell} active="saved">
        <EditableMain className="px-4 py-8 sm:px-8">
          <h1 className="text-2xl font-bold">Bookmarks</h1>
          <p className="mb-7 mt-2 text-sm text-[var(--slot4-muted-text)]">Posts you saved in this browser.</p>
          <SavedList />
        </EditableMain>
      </EditableSiteShell>
    )
  }

  const query = (resolved.q || '').trim()
  const category = resolved.category ? normalizeCategory(resolved.category) : ''
  const task = enabledTasks.find((item) => item.key === resolved.task)
  // One request per type, so posts whose payload omits its type still resolve to the right detail page.
  const feeds = await Promise.all((task ? [task] : enabledTasks).map(async (config) => {
    const feed = await fetchSiteFeed(1000, { fresh: true, task: config.contentType })
    return (feed?.posts || []).filter((post) => (getPostTaskKey(post) || config.key) === config.key && matches(post, query.toLowerCase(), category)).map((post) => ({ item: toFeedItem(post, config.key), at: Date.parse(post.publishedAt || post.createdAt || '') || 0 }))
  }))
  const results = feeds.flat().filter((entry): entry is { item: FeedItem; at: number } => Boolean(entry.item)).sort((a, b) => b.at - a.at).map(({ item }) => item)
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE))
  const page = Math.min(totalPages, Math.max(1, Math.floor(Number(resolved.page) || 1)))
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const categoryLabel = CATEGORY_OPTIONS.find((item) => item.slug === category)?.name || resolved.category || ''
  const hrefFor = (target: number) => {
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (category) params.set('category', category)
    if (task) params.set('task', task.key)
    if (target > 1) params.set('page', String(target))
    return `/search${params.size ? `?${params}` : ''}`
  }

  return (
    <EditableSiteShell data={shell} panel>
      <EditableMain className="px-4 py-8 sm:px-8">
        <h1 className="break-words text-2xl font-bold">{query ? `Results for “${query}”` : categoryLabel || 'Discover'}</h1>
        <p className="mt-2 text-sm text-[var(--slot4-muted-text)]">{results.length} {results.length === 1 ? 'post' : 'posts'}{query && categoryLabel ? ` in ${categoryLabel}` : ''}</p>
        <form action="/search" className="my-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
          <input name="q" type="search" defaultValue={query} aria-label="Search posts" placeholder={pagesContent.search.hero.placeholder} className={`${field} min-w-0 sm:col-span-2 lg:col-span-1`} />
          <select name="category" defaultValue={category} aria-label="Category" className={`${field} min-w-0 lg:w-40`}>
            <option value="">All categories</option>
            {category && !CATEGORY_OPTIONS.some((item) => item.slug === category) ? <option value={category}>{categoryLabel}</option> : null}
            {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
          </select>
          <select name="task" defaultValue={task?.key || ''} aria-label="Content type" className={`${field} min-w-0 lg:w-36`}>
            <option value="">All types</option>
            {enabledTasks.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
          </select>
          <button type="submit" className="h-11 bg-[var(--editable-cta-bg)] px-6 text-sm font-medium text-[var(--editable-cta-text)] hover:brightness-105 sm:col-span-2 lg:col-span-1">Search</button>
        </form>
        {visible.length ? <FeedGrid items={visible} eager={4} /> : <FeedEmpty title="No matching posts" body="Try a different keyword, content type or category." />}
        {totalPages > 1 ? (
          <nav aria-label="Pages" className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
            {page > 1 ? <Link href={hrefFor(page - 1)} className={pageLink}>Previous</Link> : null}
            <span className="px-3 text-[var(--slot4-muted-text)]">Page {page} of {totalPages}</span>
            {page < totalPages ? <Link href={hrefFor(page + 1)} className={pageLink}>Next</Link> : null}
          </nav>
        ) : null}
      </EditableMain>
    </EditableSiteShell>
  )
}
