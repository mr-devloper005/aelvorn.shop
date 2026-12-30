'use client'

import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import { CheckCircle2, SquarePen } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass = 'h-12 w-full border border-[var(--editable-border)] bg-white px-4 text-sm outline-none transition placeholder:text-[var(--slot4-soft-muted-text)] focus:border-[var(--slot4-accent)]'
const primary = 'inline-flex h-12 items-center justify-center gap-2 bg-[var(--editable-cta-bg)] px-6 text-sm font-medium text-[var(--editable-cta-text)] transition hover:brightness-105'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled), [])
  const [task, setTask] = useState<TaskKey>((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
          <h1 className="text-3xl font-bold">{pagesContent.create.locked.title}</h1>
          <p className="mt-3 text-base leading-7 text-[var(--slot4-muted-text)]">{pagesContent.create.locked.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/login" className={primary}>Login</Link>
            <Link href="/signup" className="inline-flex h-12 items-center border border-[var(--editable-border)] bg-white px-6 text-sm font-medium hover:border-[var(--slot4-accent)]">Create an account</Link>
          </div>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
        <h1 className="text-3xl font-bold">{pagesContent.create.hero.title}</h1>
        <p className="mt-3 text-base leading-7 text-[var(--slot4-muted-text)]">{pagesContent.create.hero.description}</p>
        <form onSubmit={submit} className="mt-8 grid gap-5 bg-white p-5 shadow-[0_1px_2px_rgba(43,42,61,0.05)] sm:p-8">
          <Labelled label="Content type">
            <select className={fieldClass} value={task} onChange={(event) => setTask(event.target.value as TaskKey)}>
              {enabledTasks.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
            </select>
          </Labelled>
          <Labelled label="Title"><input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} required /></Labelled>
          <div className="grid gap-5 sm:grid-cols-2">
            <Labelled label="Category"><input className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)} /></Labelled>
            <Labelled label="Website or file URL"><input className={fieldClass} type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://" /></Labelled>
          </div>
          <Labelled label="Image URL"><input className={fieldClass} type="url" value={image} onChange={(event) => setImage(event.target.value)} placeholder="https://" /></Labelled>
          <Labelled label="Summary"><textarea className={`${fieldClass} min-h-24 py-3`} value={summary} onChange={(event) => setSummary(event.target.value)} required /></Labelled>
          <Labelled label="Details"><textarea className={`${fieldClass} min-h-48 py-3`} value={body} onChange={(event) => setBody(event.target.value)} required /></Labelled>
          {created ? (
            <p role="status" className="flex items-start gap-2 bg-emerald-50 p-4 text-sm text-emerald-900"><CheckCircle2 className="h-5 w-5 shrink-0" /> <span><strong>{pagesContent.create.successTitle}</strong> {created.title}</span></p>
          ) : null}
          <button type="submit" className={primary}><SquarePen className="h-4 w-4" /> {pagesContent.create.submitLabel}</button>
        </form>
      </main>
    </EditableSiteShell>
  )
}

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-2 text-sm font-semibold">{label}<span className="font-normal">{children}</span></label>
}
