import Link from 'next/link'
import type { FeedItem } from '@/editable/data/feed-types'
import { AuthorAvatar } from '@/editable/components/AuthorAvatar'
import { PostImage } from '@/editable/components/PostImage'
import { PostMenu, SaveButton, ShareButton } from '@/editable/components/PostActions'

function Meta({ item }: { item: FeedItem }) {
  const parts = item.meta.length ? item.meta : [item.taskLabel]
  return (
    <p className="min-w-0 truncate text-[13px] text-[var(--slot4-muted-text)]">
      {parts.map((part, index) => <span key={part}>{index ? <span aria-hidden="true" className="px-2">•</span> : null}{part}</span>)}
    </p>
  )
}

export function FeedCard({ item, eager = false }: { item: FeedItem; eager?: boolean }) {
  return (
    <article className="group flex min-w-0 flex-col bg-white p-1.5 pb-0 shadow-[0_1px_2px_rgba(43,42,61,0.05)]">
      <div className="relative">
        <Link href={item.href} aria-label={item.title} className="block aspect-[1.64] overflow-hidden bg-[var(--slot4-media-bg)] shadow-[0_12px_22px_-12px_rgba(43,42,61,0.45)]">
          <PostImage item={item} eager={eager} className="transition duration-500 group-hover:scale-[1.03]" />
        </Link>
        <Link href={item.category ? `/search?category=${encodeURIComponent(item.category)}` : `/search?task=${item.task}`} className="absolute left-2.5 top-2.5 max-w-[60%] truncate bg-white/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--slot4-dark-bg)] transition hover:bg-white">
          {item.category || item.taskLabel}
        </Link>
        <div className="absolute right-2 top-2 grid gap-2">
          <SaveButton item={item} />
          <ShareButton item={item} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-5">
        <h3 className="line-clamp-2 text-[17px] font-bold leading-[1.4]">
          <Link href={item.href} className="hover:text-[var(--slot4-accent)]">{item.title}</Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2.5">
          <Meta item={item} />
          <PostMenu item={item} />
        </div>
      </div>
    </article>
  )
}

export function FeedRow({ item }: { item: FeedItem }) {
  return (
    <article className="group grid grid-cols-[112px_minmax(0,1fr)] gap-4 sm:grid-cols-[150px_minmax(0,1fr)]">
      <div className="relative self-start">
        <Link href={item.href} aria-label={item.title} className="block aspect-[1.24] overflow-hidden bg-[var(--slot4-media-bg)] shadow-[0_12px_22px_-12px_rgba(43,42,61,0.5)]">
          <PostImage item={item} className="transition duration-500 group-hover:scale-[1.03]" />
        </Link>
        {item.category ? <span className="pointer-events-none absolute left-1.5 top-1.5 max-w-[88%] truncate bg-[rgba(43,42,61,0.72)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-white">{item.category}</span> : null}
      </div>
      <div className="flex min-w-0 flex-col">
        {item.author ? (
          <Link href={`/search?q=${encodeURIComponent(item.author)}`} className="flex min-w-0 items-center gap-2 text-[13px] font-semibold hover:text-[var(--slot4-accent)]">
            <AuthorAvatar name={item.author} />
            <span className="truncate">{item.author}</span>
          </Link>
        ) : null}
        <h3 className="mt-2 line-clamp-3 text-[15px] font-bold leading-[1.4]">
          <Link href={item.href} className="hover:text-[var(--slot4-accent)]">{item.title}</Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <Meta item={item} />
          <div className="flex shrink-0"><SaveButton item={item} variant="plain" /><PostMenu item={item} /></div>
        </div>
      </div>
    </article>
  )
}

export function FeedEmpty({ title, body }: { title: string; body: string }) {
  return (
    <div className="border border-dashed border-[#cfcfd6] px-6 py-14 text-center">
      <p className="text-[17px] font-bold">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--slot4-muted-text)]">{body}</p>
    </div>
  )
}
