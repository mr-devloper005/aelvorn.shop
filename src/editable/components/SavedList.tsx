'use client'

import { FeedEmpty } from '@/editable/cards/FeedCards'
import { FeedGrid } from '@/editable/cards/FeedGrid'
import { useSavedPosts } from '@/editable/components/SavedPosts'

export function SavedList() {
  const { saved } = useSavedPosts()
  if (!saved.length) return <FeedEmpty title="No bookmarks yet" body="Tap the heart on any post to keep it here. Bookmarks are stored in this browser." />
  return <FeedGrid items={saved} wide />
}
