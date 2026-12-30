import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'

const links = [
  ...SITE_CONFIG.tasks.filter((task) => task.enabled).map((task) => ({ label: task.label, href: task.route })),
  { label: 'Search', href: '/search' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function EditableFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-[var(--editable-border)] px-5 py-6 text-[13px] text-[var(--slot4-muted-text)] sm:px-8">
      <p>© {new Date().getFullYear()} {SITE_CONFIG.name}</p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
        {links.map((link) => <Link key={link.href} href={link.href} className="hover:text-[var(--slot4-page-text)]">{link.label}</Link>)}
      </nav>
    </footer>
  )
}
