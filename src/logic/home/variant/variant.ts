import type { Session } from '@/types/apiContract'

export type HomeVariant = { kind: 'visitor' } | { kind: 'member'; firstName: string }

export function homeVariantFor(session: Session): HomeVariant {
  return session === null ? { kind: 'visitor' } : { kind: 'member', firstName: session.user.name }
}
