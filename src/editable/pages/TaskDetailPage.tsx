import { notFound } from 'next/navigation'
import { buildPostMetadata, buildTaskMetadata } from '@/lib/seo'
import { fetchArticleComments, fetchTaskPostBySlug, fetchTaskPosts } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { TaskDetailView } from '@/editable/pages/TaskDetailView'
import { getShellData } from '@/editable/data/feed'
import { toFeedItem } from '@/editable/data/feed-item'
import type { FeedItem } from '@/editable/data/feed-types'

export { TaskDetailView }

export const revalidate = 3

export async function generateEditableDetailMetadata(task: TaskKey, params: Promise<{ slug?: string; username?: string }>) {
  const resolved = await params
  const slug = resolved.slug || resolved.username || ''
  const post = await fetchTaskPostBySlug(task, slug)
  return post ? await buildPostMetadata(task, post) : await buildTaskMetadata(task)
}

export async function EditableTaskDetailRoute({ task, params }: { task: TaskKey; params: Promise<{ slug?: string; username?: string }> }) {
  const resolved = await params
  const slug = resolved.slug || resolved.username || ''
  const post = await fetchTaskPostBySlug(task, slug)
  if (!post) notFound()
  const [posts, comments, shell] = await Promise.all([
    fetchTaskPosts(task, 7),
    task === 'article' ? fetchArticleComments(post.slug, 50) : [],
    getShellData(),
  ])
  const related = posts
    .filter((item) => item.slug !== post.slug)
    .map((item) => toFeedItem(item, task))
    .filter((item): item is FeedItem => Boolean(item))
    .slice(0, 4)
  return <TaskDetailView task={task} post={post} related={related} comments={comments} shell={shell} />
}
