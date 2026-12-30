'use client'

import type { ReactNode } from 'react'
import { Inter } from 'next/font/google'
import type { ShellData } from '@/editable/data/feed'
import { EditableNavbar } from '@/editable/shell/EditableNavbar'
import { EditableRail } from '@/editable/shell/EditableRail'
import { EditableSidePanel } from '@/editable/shell/EditableSidePanel'
import { EditableFooter } from '@/editable/shell/EditableFooter'
import { EditablePageMotion } from '@/editable/shell/EditablePageMotion'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

/*
  App frame: dark top bar, icon rail, content column, optional side panel.
  `data` comes from getShellData() on server pages. Client pages leave it out
  and get the same frame without contributors, bell count or side panel.
*/
export function EditableSiteShell({ children, className = '', data, panel = false, active }: { children: ReactNode; className?: string; data?: ShellData; panel?: boolean; active?: string }) {
  const showPanel = Boolean(panel && data)
  return (
    <div className={`editable-site-root ${inter.variable} ${dc.shell.page} pb-16 md:pb-0 ${className}`}>
      <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" />
      <link rel="apple-touch-icon" href="/apple-icon.png?v=2" />
      <EditableNavbar weeklyCount={data?.weeklyIsRecent ? data.weekly.length : 0} />
      <div className="flex">
        <EditableRail authors={data?.authors} active={active} />
        <div className={`grid min-h-[calc(100vh-72px)] min-w-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto] ${showPanel ? 'xl:grid-cols-[minmax(0,1fr)_clamp(420px,36vw,600px)]' : ''}`}>
          <EditablePageMotion>{children}</EditablePageMotion>
          {showPanel && data ? <EditableSidePanel items={data.weekly} recent={data.weeklyIsRecent} /> : null}
          <EditableFooter />
        </div>
      </div>
    </div>
  )
}
