import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

/*
  Task surfaces (archive + detail) share the dashboard look: grey canvas, white
  square cards, apricot fills and a darker apricot for text and icons. Only the
  copy (kicker / note) differs per task. Tokens are delivered via `--tk-*`.
*/

export type TaskTheme = {
  /** short flavour word shown as an eyebrow kicker */
  kicker: string
  /** one-line mood note for the page intro */
  note: string
  dark: boolean
  fontDisplay: string
  fontBody: string
  bg: string
  surface: string
  raised: string
  text: string
  muted: string
  line: string
  /** accent for text and icons */
  accent: string
  /** accent for button backgrounds, pairs with onAccent */
  fill: string
  accentSoft: string
  onAccent: string
  glow: string
  radius: string
}

const FONT = "var(--font-inter), system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"

// Shared palette: every task inherits this; only kicker/note differ.
const base = {
  dark: false,
  fontDisplay: FONT,
  fontBody: FONT,
  bg: '#f7f7f8',
  surface: '#ffffff',
  raised: '#f1f1f3',
  text: '#23222f',
  muted: '#6a6976',
  line: '#dcdce2',
  accent: '#a84a12',
  fill: '#f9a96b',
  accentSoft: '#fdeee2',
  onAccent: '#23222f',
  glow: 'rgba(249,169,107,0.1)',
  radius: '2px',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Articles', note: 'In-depth reads, guides and stories worth your time.' },
  listing: { ...base, kicker: 'Businesses', note: 'Find, compare and connect with local businesses.' },
  classified: { ...base, kicker: 'Marketplace', note: 'Fresh offers and listings, ready to act on.' },
  image: { ...base, kicker: 'Photos', note: 'A visual feed of standout images and galleries.' },
  sbm: { ...base, kicker: 'Bookmarks', note: 'Curated resources and links worth saving.' },
  pdf: { ...base, kicker: 'Documents', note: 'Downloadable guides, reports and references.' },
  profile: { ...base, kicker: 'People', note: 'Discover creators, businesses and profiles.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme {
  return taskThemes[task] || taskThemes.article
}

/** All `--tk-*` tokens + font overrides for a task surface, ready for `style`. */
export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg,
    '--tk-surface': t.surface,
    '--tk-raised': t.raised,
    '--tk-text': t.text,
    '--tk-muted': t.muted,
    '--tk-line': t.line,
    '--tk-accent': t.accent,
    '--tk-fill': t.fill,
    '--tk-accent-soft': t.accentSoft,
    '--tk-on-accent': t.onAccent,
    '--tk-glow': t.glow,
    '--tk-radius': t.radius,
    // Re-point the shared article-body accent vars so post HTML (headings,
    // links) inherits this task's accent instead of the global site accent.
    '--slot4-accent': t.accent,
    '--slot4-accent-fill': t.fill,
    '--editable-font-display': t.fontDisplay,
    '--editable-font-body': t.fontBody,
    fontFamily: t.fontBody,
  } as CSSProperties
}
