'use client'

import Link from 'next/link'
import type { FeedCategory, FeedItem } from '@/editable/data/feed-types'
import { FeedEmpty } from '@/editable/cards/FeedCards'
import { FeedGrid } from '@/editable/cards/FeedGrid'
import { FeedTabs, ScrollStrip, TodayLabel } from '@/editable/components/HomeControls'

export type HomeFeed = { key: string; label: string; route: string; total: number; items: FeedItem[] }

/** Today's date beside the category strip. */
export function EditableHomeHero({ categories }: { categories: FeedCategory[] }) {
  return (
    <div className="flex flex-col gap-4 border-b border-[var(--editable-border)] pb-5 sm:flex-row sm:items-center sm:gap-7">
      <TodayLabel />
      <span className="hidden h-11 w-px bg-[var(--editable-border)] sm:block" />
      <ScrollStrip label="Categories">
        {categories.map((category) => (
          <Link key={category.slug} href={`/search?category=${encodeURIComponent(category.slug)}`} className="shrink-0 py-2 text-[14px] uppercase tracking-[0.05em] text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-page-text)]">{category.name}</Link>
        ))}
      </ScrollStrip>
    </div>
  )
}

/** All posts, then one tab per enabled content type. */
export function EditableTimeCollections({ latest, feeds }: { latest: FeedItem[]; feeds: HomeFeed[] }) {
  const all = { key: 'latest', label: 'Latest', route: '/search', total: latest.length, items: latest }
  return (
    <div className="mt-8">
    <FeedTabs
      tabs={[all, ...feeds].map((feed) => ({
        key: feed.key,
        label: feed.label,
        content: feed.items.length ? (
          <>
            <FeedGrid items={feed.items} eager={feed.key === 'latest' ? 4 : 0} />
            <div className="mt-9 text-center">
              <Link href={feed.route} className="inline-flex h-11 items-center bg-[var(--slot4-dark-bg)] px-7 text-sm font-medium text-white transition hover:opacity-90">
                {feed.key === 'latest' ? 'Browse all posts' : `View all ${feed.total}`}
              </Link>
            </div>
          </>
        ) : (
          <FeedEmpty title={feed.key === 'latest' ? 'No posts yet' : `No ${feed.label} posts yet`} body="This page fills itself as soon as the first post is published." />
        ),
      }))}
    />
    </div>
  )
}
