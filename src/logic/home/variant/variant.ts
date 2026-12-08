import type { Session } from '@/types/apiContract'

export type HomeVariant = { kind: 'visitor' } | { kind: 'member'; firstName: string }

export function homeVariantFor(_session: Session): HomeVariant {
  return { kind: 'member', firstName: '' }
}
