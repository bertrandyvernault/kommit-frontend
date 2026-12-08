import type { ReactNode } from 'react'
import { Link } from 'react-router'

import Logo from '@/components/ui/Logo'
import { routes } from '@/data/routes'
import { site } from '@/data/site'

type SiteHeaderProps = {
  children: ReactNode
}

export default function SiteHeader({ children }: SiteHeaderProps) {
  return (
    <header className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3 bg-header px-4 py-5 backdrop-blur-[6px] sm:px-6">
      <Link
        to={routes.home}
        aria-label={`${site.brand}, accueil`}
        className="cursor-pointer rounded-control focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
      >
        <Logo />
      </Link>
      <nav className="flex items-center gap-3 sm:gap-6">{children}</nav>
    </header>
  )
}
