import { LockIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { site } from '@/data/site'

type AuthCardProps = {
  title: string
  switchPrompt: string
  switchLink: { label: string; to: string; trailing?: string }
  children: ReactNode
}

export default function AuthCard({ title, switchPrompt, switchLink, children }: AuthCardProps) {
  return (
    <div className="flex w-full max-w-[400px] flex-col items-center">
      <section className="flex min-h-[479px] w-full flex-col items-center gap-8 rounded-surface border border-card-border bg-white p-6 drop-shadow-card sm:p-[33px]">
        <h1 className="w-full text-center text-2xl leading-[33.6px] font-bold text-ink">{title}</h1>
        {children}
        <p className="text-center text-sm leading-5 text-label">
          {switchPrompt}{' '}
          <Link to={switchLink.to} className="cursor-pointer text-brand">
            {switchLink.label}
          </Link>
          {switchLink.trailing}
        </p>
      </section>
      <div className="flex items-center gap-2 pt-8">
        <LockIcon className="size-3 text-label-muted" aria-hidden />
        <span className="text-[10px] leading-[15px] font-medium tracking-[1px] text-label-muted uppercase">
          {site.securityNotice}
        </span>
      </div>
    </div>
  )
}
