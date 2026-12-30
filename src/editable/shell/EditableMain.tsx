'use client'

import type { CSSProperties, ReactNode } from 'react'

/*
  React can lose its place while hydrating when a DOM element's direct child is
  a server-streamed node that has not arrived yet, and then re-renders the whole
  page on the client. Putting a component between the element and the streamed
  children avoids that, so page wrappers go through here.
*/
export function Streamed({ children }: { children: ReactNode }) {
  return <>{children}</>
}

export function EditableMain({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <main className={className} style={style}><Streamed>{children}</Streamed></main>
}
