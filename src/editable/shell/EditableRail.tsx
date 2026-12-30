'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bookmark, Compass, Home, Mail } from 'lucide-react'
import type { FeedAuthor } from '@/editable/data/feed-types'
import { AuthorAvatar } from '@/editable/components/AuthorAvatar'

const links = [
  { label: 'Home', href: '/', match: '/', icon: Home, fill: true },
  { label: 'Discover', href: '/search', match: '/search', icon: Compass, fill: false },
  { label: 'Bookmark', href: '/search?view=saved', match: 'saved', icon: Bookmark, fill: true },
  { label: 'Contact', href: '/contact', match: '/contact', icon: Mail, fill: false },
]

export function EditableRail({ authors = [], active: section }: { authors?: FeedAuthor[]; active?: string }) {
  const pathname = usePathname()
  const items = links.map(({ label, href, match, icon: Icon, fill }) => {
    const active = section ? section === match : pathname === match
    return (
      <Link key={label} href={href} aria-current={active ? 'page' : undefined} className={`flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.04em] transition hover:text-[var(--slot4-page-text)] ${active ? 'font-bold text-[var(--slot4-page-text)]' : 'text-[var(--slot4-muted-text)]'}`}>
        <Icon className={`h-[22px] w-[22px] ${active && fill ? 'fill-current' : ''}`} strokeWidth={1.6} />
        {label}
      </Link>
    )
  })
  return (
    <>
      <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-24 shrink-0 flex-col items-center overflow-y-auto bg-[var(--slot4-rail-bg)] py-8 [scrollbar-width:none] md:flex">
        <nav aria-label="Main" className="grid gap-8">{items}</nav>
        {authors.length ? (
          <div className="mt-8 grid w-full justify-items-center gap-5 pb-4">
            <span className="h-px w-12 bg-[#d6d6dc]" />
            <p className="text-[11px] uppercase tracking-[0.04em] text-[var(--slot4-muted-text)]">Authors</p>
            {authors.map(({ name, count }) => (
              <Link key={name} href={`/search?q=${encodeURIComponent(name)}`} title={name} aria-label={`${name}, ${count} ${count === 1 ? 'post' : 'posts'}`} className="relative transition hover:-translate-y-0.5">
                <AuthorAvatar name={name} className="h-10 w-10 text-sm" />
                <span className="absolute -right-2 -top-1 min-w-5 bg-[var(--slot4-badge)] px-1 text-center text-[11px] font-semibold leading-[18px] text-white">{count > 9 ? '9+' : count}</span>
              </Link>
            ))}
          </div>
        ) : null}
      </aside>
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#dcdce2] bg-[var(--slot4-rail-bg)] py-2 md:hidden">{items}</nav>
    </>
  )
}
