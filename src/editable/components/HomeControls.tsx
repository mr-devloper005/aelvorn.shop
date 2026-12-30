'use client'

import { useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import Link from 'next/link'
import { ChevronRight, SlidersHorizontal } from 'lucide-react'

const noop = () => () => {}

/** Rendered from the visitor's clock, so a cached page never shows yesterday. */
export function TodayLabel() {
  const today = useSyncExternalStore(noop, () => new Date().toDateString(), () => '')
  const date = today ? new Date(today) : null
  return (
    <div className="min-h-[46px] min-w-[150px] shrink-0">
      <p className="text-[17px] font-bold uppercase tracking-[0.03em]">{date?.toLocaleDateString('en-US', { weekday: 'long' })}</p>
      <p className="mt-1 text-[14px] text-[var(--slot4-muted-text)]">{date?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
    </div>
  )
}

export function ScrollStrip({ children, label }: { children: ReactNode; label: string }) {
  const strip = useRef<HTMLDivElement>(null)
  return (
    <div className="relative min-w-0 flex-1">
      <nav ref={strip} aria-label={label} className="flex items-center gap-9 overflow-x-auto pr-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{children}</nav>
      <span className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--slot4-page-bg)] via-[var(--slot4-page-bg)] to-transparent" />
      <button type="button" aria-label={`Scroll ${label.toLowerCase()}`} onClick={() => {
        const node = strip.current
        if (!node) return
        const atEnd = node.scrollLeft + node.clientWidth >= node.scrollWidth - 4
        node.scrollTo({ left: atEnd ? 0 : node.scrollLeft + 240, behavior: 'smooth' })
      }} className="absolute right-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_3px_12px_rgba(43,42,61,0.16)]">
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}

export function FeedTabs({ tabs }: { tabs: Array<{ key: string; label: string; content: ReactNode }> }) {
  const [active, setActive] = useState(tabs[0]?.key)
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div role="tablist" aria-label="Posts" className="flex min-w-0 gap-7 overflow-x-auto [scrollbar-width:none]" onKeyDown={(event) => {
          const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
          if (!step) return
          const next = tabs[(tabs.findIndex((tab) => tab.key === active) + step + tabs.length) % tabs.length]
          setActive(next.key)
          document.getElementById(`tab-${next.key}`)?.focus()
        }}>
          {tabs.map((tab) => {
            const selected = tab.key === active
            return (
              <button key={tab.key} id={`tab-${tab.key}`} type="button" role="tab" aria-selected={selected} aria-controls={`panel-${tab.key}`} tabIndex={selected ? 0 : -1} onClick={() => setActive(tab.key)} className={`relative shrink-0 pb-3.5 text-[15px] uppercase tracking-[0.05em] transition ${selected ? 'font-bold after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-7 after:bg-[var(--slot4-accent-fill)]' : 'text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)]'}`}>{tab.label}</button>
            )
          })}
        </div>
        <Link href="/search" aria-label="Search and filter posts" className="flex h-9 w-9 shrink-0 items-center justify-center text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)]"><SlidersHorizontal className="h-5 w-5" /></Link>
      </div>
      {tabs.map((tab) => <div key={tab.key} id={`panel-${tab.key}`} role="tabpanel" aria-labelledby={`tab-${tab.key}`} hidden={tab.key !== active} className="pt-6">{tab.content}</div>)}
    </>
  )
}
