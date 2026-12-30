'use client'

import { useSyncExternalStore } from 'react'
import type { FeedItem } from '@/editable/data/feed-types'

const KEY = 'aelvorn:saved-posts'
const EVENT = 'aelvorn-saved-change'
const EMPTY: FeedItem[] = []
let rawCache: string | null = null
let listCache: FeedItem[] = EMPTY

function read(): FeedItem[] {
  let raw: string | null = null
  try {
    raw = window.localStorage.getItem(KEY)
  } catch {
    return listCache
  }
  if (raw === rawCache) return listCache
  rawCache = raw
  try {
    const parsed = JSON.parse(raw || '[]')
    listCache = Array.isArray(parsed) ? parsed : EMPTY
  } catch {
    listCache = EMPTY
  }
  return listCache
}

function subscribe(notify: () => void) {
  window.addEventListener(EVENT, notify)
  window.addEventListener('storage', notify)
  return () => {
    window.removeEventListener(EVENT, notify)
    window.removeEventListener('storage', notify)
  }
}

/** Bookmarks live in this browser only: the backend has no saved-posts endpoint. */
export function useSavedPosts() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY)
  const toggle = (item: FeedItem) => {
    const current = read()
    const next = current.some((entry) => entry.href === item.href)
      ? current.filter((entry) => entry.href !== item.href)
      : [item, ...current].slice(0, 200)
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      return
    }
    window.dispatchEvent(new Event(EVENT))
  }
  return { saved, toggle }
}
