'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, ChevronDown, Menu, Search, SquarePen, UserRound, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

const menuLinks = [
  { label: 'Home', href: '/' },
  ...SITE_CONFIG.tasks.filter((task) => task.enabled).map((task) => ({ label: task.label, href: task.route })),
  { label: 'Search', href: '/search' },
  { label: 'Bookmarks', href: '/search?view=saved' },
  { label: 'Write', href: '/create' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const iconButton = 'relative flex h-10 w-10 shrink-0 items-center justify-center text-white transition hover:bg-white/10'

export function EditableNavbar({ weeklyCount = 0 }: { weeklyCount?: number }) {
  const [menu, setMenu] = useState(false)
  const [account, setAccount] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const close = () => { setMenu(false); setAccount(false) }

  useEffect(() => {
    if (!menu && !account) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menu, account])

  return (
    <header className="sticky top-0 z-50 bg-[var(--editable-nav-bg)] text-white">
      <div className="relative z-10 flex h-[72px] items-center gap-2 bg-[var(--editable-nav-bg)] px-3 sm:gap-4 sm:px-7">
        <button type="button" aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => { setMenu((value) => !value); setAccount(false) }} className={iconButton}>
          {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <img src="/favicon.svg?v=2" alt="" width={34} height={34} className="h-[34px] w-[34px]" />
          <span className="hidden text-[19px] font-semibold uppercase tracking-[0.08em] min-[400px]:block">{SITE_CONFIG.name}</span>
        </Link>

        <form action="/search" role="search" className="mx-auto hidden h-11 w-full min-w-0 max-w-[450px] items-center bg-[var(--editable-search-bg)] md:flex">
          <input name="q" type="search" aria-label="Search posts" placeholder="Search anything here" className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-[#b9b8c6]" />
          <button type="submit" aria-label="Search" className="flex h-11 w-12 items-center justify-center text-[#c9c8d4] hover:text-white"><Search className="h-[18px] w-[18px]" /></button>
        </form>

        <div className="ml-auto flex items-center gap-1 sm:gap-3 md:ml-0">
          <Link href="/search" aria-label="Search" className={`${iconButton} md:hidden`}><Search className="h-5 w-5" /></Link>
          <Link href="/create" className="flex h-11 items-center gap-2.5 bg-[var(--editable-cta-bg)] px-3.5 text-[15px] font-medium text-[var(--editable-cta-text)] transition hover:brightness-105 sm:px-6">
            <SquarePen className="h-[18px] w-[18px]" /> <span className="max-[359px]:sr-only">Write</span>
          </Link>
          <span className="hidden h-7 w-px bg-white/15 sm:block" />
          <Link href="/#this-week" aria-label={weeklyCount ? `${weeklyCount} new posts this week` : 'Latest posts'} className={`${iconButton} hidden sm:flex`}>
            <Bell className="h-5 w-5" />
            {weeklyCount ? <span className="absolute right-0 top-0.5 min-w-5 bg-[var(--slot4-badge)] px-1 text-center text-[11px] font-semibold leading-[18px]">{weeklyCount}</span> : null}
          </Link>
          <span className="hidden h-7 w-px bg-white/15 sm:block" />
          <div className="relative">
            <button type="button" aria-expanded={account} aria-label="Account" onClick={() => { setAccount((value) => !value); setMenu(false) }} className="flex h-11 items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5a596f] text-sm font-semibold uppercase">
                {session ? session.name.charAt(0) : <UserRound className="h-5 w-5" />}
              </span>
              <ChevronDown className="hidden h-4 w-4 text-[#c9c8d4] sm:block" />
            </button>
            {account ? (
              <div className="absolute right-0 top-[58px] w-52 bg-white py-2 text-[var(--slot4-page-text)] shadow-[0_14px_40px_rgba(43,42,61,0.25)]">
                {session ? <p className="truncate px-4 py-2 text-sm font-semibold">{session.name}</p> : null}
                {(session ? [] : [{ label: 'Login', href: '/login' }, { label: 'Create an account', href: '/signup' }]).map((item) => (
                  <Link key={item.href} href={item.href} onClick={close} className="block px-4 py-2.5 text-sm hover:bg-[var(--slot4-panel-bg)]">{item.label}</Link>
                ))}
                <Link href="/search?view=saved" onClick={close} className="block px-4 py-2.5 text-sm hover:bg-[var(--slot4-panel-bg)]">Bookmarks</Link>
                {session ? <button type="button" onClick={() => { logout(); close() }} className="block w-full px-4 py-2.5 text-left text-sm hover:bg-[var(--slot4-panel-bg)]">Logout</button> : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {menu || account ? <button type="button" tabIndex={-1} aria-label="Close menu" onClick={close} className={`fixed inset-0 top-[72px] cursor-default ${menu ? 'bg-black/35' : ''}`} /> : null}
      {menu ? (
        <nav aria-label="All pages" className="absolute left-0 top-[72px] h-[calc(100dvh-72px)] w-[280px] max-w-[85vw] overflow-y-auto bg-white py-5 text-[var(--slot4-page-text)] shadow-[12px_0_40px_rgba(43,42,61,0.2)]">
          {menuLinks.map((item) => {
            const active = pathname === item.href
            return (
              <Link key={item.href} href={item.href} onClick={close} aria-current={active ? 'page' : undefined} className={`block border-l-[3px] px-7 py-3 text-[15px] transition hover:bg-[var(--slot4-panel-bg)] ${active ? 'border-[var(--slot4-accent-fill)] font-bold' : 'border-transparent'}`}>{item.label}</Link>
            )
          })}
        </nav>
      ) : null}
    </header>
  )
}
