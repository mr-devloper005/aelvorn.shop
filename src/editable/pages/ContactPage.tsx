import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { getShellData } from '@/editable/data/feed'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default async function ContactPage() {
  return (
    <EditableSiteShell data={await getShellData()}>
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
        <h1 className="text-3xl font-bold">{pagesContent.contact.title}</h1>
        <p className="mt-3 text-base leading-7 text-[var(--slot4-muted-text)]">{pagesContent.contact.description}</p>
        <section className="mt-8 bg-white p-5 shadow-[0_1px_2px_rgba(43,42,61,0.05)] sm:p-8">
          <h2 className="text-lg font-bold">{pagesContent.contact.formTitle}</h2>
          <EditableContactLeadForm />
        </section>
      </main>
    </EditableSiteShell>
  )
}
