'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Check, Heart, MoreHorizontal, Share2 } from 'lucide-react'
import type { FeedItem } from '@/editable/data/feed-types'
import { useSavedPosts } from '@/editable/components/SavedPosts'

const square = 'flex h-9 w-9 items-center justify-center bg-white/85 text-[var(--slot4-dark-bg)] transition hover:bg-white'
const plain = 'flex h-8 w-8 items-center justify-center text-[var(--slot4-soft-muted-text)] transition hover:text-[var(--slot4-page-text)]'

async function copyLink(href: string) {
  try {
    await navigator.clipboard.writeText(new URL(href, window.location.origin).toString())
    return true
  } catch {
    return false
  }
}

export function SaveButton({ item, variant = 'square' }: { item: FeedItem; variant?: 'square' | 'plain' }) {
  const { saved, toggle } = useSavedPosts()
  const active = saved.some((entry) => entry.href === item.href)
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`${active ? 'Remove from' : 'Save to'} bookmarks: ${item.title}`}
      onClick={() => toggle(item)}
      className={variant === 'square' ? square : plain}
    >
      <Heart className={`h-[18px] w-[18px] ${active ? 'fill-[var(--slot4-badge)] text-[var(--slot4-badge)]' : ''}`} strokeWidth={1.8} />
    </button>
  )
}

export function ShareButton({ item }: { item: FeedItem }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: item.title, url: new URL(item.href, window.location.origin).toString() })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    if (await copyLink(item.href)) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }
  return (
    <button type="button" onClick={share} aria-label={copied ? 'Link copied' : `Share: ${item.title}`} className={square}>
      {copied ? <Check className="h-[18px] w-[18px]" /> : <Share2 className="h-[18px] w-[18px]" strokeWidth={1.8} />}
    </button>
  )
}

export function PostMenu({ item }: { item: FeedItem }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const { saved, toggle } = useSavedPosts()
  const active = saved.some((entry) => entry.href === item.href)

  useEffect(() => {
    if (!open) return
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  const row = 'block w-full px-4 py-2.5 text-left text-sm hover:bg-[var(--slot4-panel-bg)]'
  return (
    <div ref={root} className="relative">
      <button type="button" aria-expanded={open} aria-label={`More options: ${item.title}`} onClick={() => { setOpen((value) => !value); setCopied(false) }} className={plain}>
        <MoreHorizontal className="h-5 w-5" />
      </button>
      {open ? (
        <div className="absolute bottom-full right-0 z-20 w-44 bg-white py-1 text-[var(--slot4-page-text)] shadow-[0_10px_30px_rgba(43,42,61,0.2)]">
          <Link href={item.href} className={row}>Open</Link>
          <button type="button" className={row} onClick={() => { toggle(item); setOpen(false) }}>{active ? 'Remove bookmark' : 'Bookmark'}</button>
          <button type="button" className={row} onClick={async () => setCopied(await copyLink(item.href))}>{copied ? 'Link copied' : 'Copy link'}</button>
        </div>
      ) : null}
    </div>
  )
}
