import Link from 'next/link'
import { SlidersHorizontal } from 'lucide-react'
import type { FeedItem } from '@/editable/data/feed-types'
import { FeedEmpty, FeedRow } from '@/editable/cards/FeedCards'

export function EditableSidePanel({ items, recent }: { items: FeedItem[]; recent: boolean }) {
  return (
    <aside id="this-week" className="scroll-mt-[72px] bg-[var(--slot4-side-bg)] xl:row-span-2">
      <div className="px-5 py-8 sm:px-8 xl:sticky xl:top-[72px] xl:max-h-[calc(100vh-72px)] xl:overflow-y-auto">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-[16px] font-bold uppercase tracking-[0.03em]">{recent ? 'New this week' : 'Latest posts'}</h2>
          <Link href="/search" aria-label="Search and filter posts" className="flex h-9 w-9 items-center justify-center text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)]"><SlidersHorizontal className="h-5 w-5" /></Link>
        </div>
        {items.length ? (
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-1">{items.map((item) => <FeedRow key={item.href} item={item} />)}</div>
        ) : (
          <FeedEmpty title="Nothing published yet" body="New listings and documents will appear here as soon as they go live." />
        )}
      </div>
    </aside>
  )
}
