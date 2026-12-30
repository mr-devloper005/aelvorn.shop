import type { TaskKey } from '@/lib/site-config'

export type FeedItem = {
  id: string
  task: TaskKey
  taskLabel: string
  title: string
  href: string
  image: string
  category: string
  author: string
  excerpt: string
  meta: string[]
}

export type FeedAuthor = { name: string; count: number }
export type FeedCategory = { name: string; slug: string }
