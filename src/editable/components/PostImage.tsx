'use client'

import { useCallback, useState } from 'react'
import { Building2, FileText } from 'lucide-react'
import type { FeedItem } from '@/editable/data/feed-types'

/** Post image with a neutral tile when the post has none, or its URL is dead. */
export function PostImage({ item, eager = false, className = '' }: { item: Pick<FeedItem, 'image' | 'task'>; eager?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  // An image can fail before hydration, when onError is not attached yet.
  const check = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth === 0) setFailed(true)
  }, [])
  if (!item.image || failed) {
    const Icon = item.task === 'listing' ? Building2 : FileText
    return (
      <span className={`flex h-full w-full items-center justify-center bg-[var(--slot4-media-bg)] text-[var(--slot4-soft-muted-text)] ${className}`}>
        <Icon className="h-1/4 max-h-12 w-1/4 max-w-12" strokeWidth={1.4} />
      </span>
    )
  }
  return (
    <img ref={check} src={item.image} alt="" loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`h-full w-full object-cover ${className}`} />
  )
}
