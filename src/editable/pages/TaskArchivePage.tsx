import Link from 'next/link'
import { buildTaskMetadata } from '@/lib/seo'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { fetchPaginatedTaskPosts } from '@/lib/task-data'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import type { SiteFeedPagination, SitePost } from '@/lib/site-connector'
import { taskPageMetadata } from '@/config/site.content'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { FeedEmpty } from '@/editable/cards/FeedCards'
import { FeedGrid } from '@/editable/cards/FeedGrid'
import { getShellData, type ShellData } from '@/editable/data/feed'
import { toFeedItem } from '@/editable/data/feed-item'
import type { FeedItem } from '@/editable/data/feed-types'
import { EditableMain } from '@/editable/shell/EditableMain'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { taskThemeStyle } from '@/editable/theme/task-themes'

export const revalidate = 3

export const taskMetadata = (task: TaskKey, path: string) =>
  buildTaskMetadata(task, {
    path,
    title: taskPageMetadata[task]?.title,
    description: taskPageMetadata[task]?.description,
  })

function pageHref(basePath: string, category: string, page: number) {
  const params = new URLSearchParams()
  if (category && category !== 'all') params.set('category', category)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${basePath}?${query}` : basePath
}

export async function EditableTaskArchiveRoute({
  task,
  searchParams,
  basePath,
}: {
  task: TaskKey
  searchParams?: Promise<{ category?: string; page?: string }>
  basePath?: string
}) {
  const resolved = (await searchParams) || {}
  const page = Math.max(1, Math.floor(Number(resolved.page) || 1))
  const category = resolved.category ? normalizeCategory(resolved.category) : 'all'
  const [{ posts, pagination }, shell] = await Promise.all([fetchPaginatedTaskPosts(task, { page, limit: 24, category }), getShellData()])
  return <TaskArchiveView task={task} posts={posts} pagination={pagination} category={category} basePath={basePath || getTaskConfig(task)?.route || `/${task}`} shell={shell} />
}

const pageLink = 'inline-flex h-11 items-center bg-white px-5 font-medium shadow-[0_1px_2px_rgba(43,42,61,0.08)] hover:text-[var(--tk-accent)]'

export function TaskArchiveView({ task, posts, pagination, category, basePath, shell }: { task: TaskKey; posts: SitePost[]; pagination: SiteFeedPagination; category: string; basePath: string; shell?: ShellData }) {
  const label = getTaskConfig(task)?.label || task
  const voice = taskPageVoices[task]
  const page = pagination.page || 1
  const items = posts.map((post) => toFeedItem(post, task)).filter((item): item is FeedItem => Boolean(item))

  return (
    <EditableSiteShell data={shell} panel>
      <EditableMain style={taskThemeStyle(task)} className="px-4 py-8 text-[var(--tk-text)] sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-[var(--tk-line)] pb-6">
          <div className="max-w-xl">
            <h1 className="text-2xl font-bold">{voice.headline}</h1>
            <p className="mt-2 text-sm leading-6 text-[var(--tk-muted)]">{voice.description}</p>
          </div>
          <form action={basePath} className="flex w-full gap-2 sm:w-auto">
            <select name="category" defaultValue={category} aria-label={voice.filterLabel} className="h-11 min-w-0 flex-1 border border-[var(--tk-line)] bg-white px-3.5 text-sm outline-none focus:border-[var(--tk-accent)] sm:w-48">
              <option value="all">All categories</option>
              {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
            <button type="submit" className="h-11 bg-[var(--tk-fill)] px-5 text-sm font-medium text-[var(--tk-on-accent)] hover:brightness-105">Filter</button>
          </form>
        </div>
        <p className="my-5 text-[13px] text-[var(--tk-muted)]">{pagination.total} {pagination.total === 1 ? 'post' : 'posts'}</p>
        {items.length ? <FeedGrid items={items} eager={4} /> : <FeedEmpty title="Nothing here yet" body={`Try another category, or check back once new ${label} posts are published.`} />}
        {pagination.totalPages > 1 ? (
          <nav aria-label="Pages" className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
            {pagination.hasPrevPage ? <Link href={pageHref(basePath, category, page - 1)} className={pageLink}>Previous</Link> : null}
            <span className="px-3 text-[var(--tk-muted)]">Page {page} of {pagination.totalPages}</span>
            {pagination.hasNextPage ? <Link href={pageHref(basePath, category, page + 1)} className={pageLink}>Next</Link> : null}
          </nav>
        ) : null}
      </EditableMain>
    </EditableSiteShell>
  )
}
