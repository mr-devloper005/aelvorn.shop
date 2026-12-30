'use client'

import { FeedCard } from '@/editable/cards/FeedCards'
import type { FeedItem } from '@/editable/data/feed-types'

/** Card grid. Use `wide` on pages without the side panel. */
export function FeedGrid({ items, eager = 0, wide = false }: { items: FeedItem[]; eager?: number; wide?: boolean }) {
  return (
    <div className={`grid gap-x-6 gap-y-7 sm:grid-cols-2 min-[1800px]:grid-cols-3 ${wide ? 'lg:grid-cols-3' : ''}`}>
      {items.map((item, index) => <FeedCard key={item.href} item={item} eager={index < eager} />)}
    </div>
  )
}
