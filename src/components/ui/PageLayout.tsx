import type { ReactNode } from 'react'

import SiteFooter from '@/components/ui/SiteFooter'
import SiteHeader from '@/components/ui/SiteHeader'

type PageLayoutProps = {
  headerActions: ReactNode
  children: ReactNode
}

export default function PageLayout({ headerActions, children }: PageLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col items-center bg-page">
      <SiteHeader>{headerActions}</SiteHeader>
      <main className="flex w-full flex-1 flex-col items-center">{children}</main>
      <SiteFooter />
    </div>
  )
}
