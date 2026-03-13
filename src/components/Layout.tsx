import type { ReactNode } from 'react'
import { NavBar } from './NavBar'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-dvh max-w-lg mx-auto">
      <main className="flex flex-col flex-1 pb-20 pt-[env(safe-area-inset-top)]">
        {children}
      </main>
      <NavBar />
    </div>
  )
}
