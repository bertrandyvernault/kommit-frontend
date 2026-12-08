import { describe, expect, it } from 'vitest'

import { homeVariantFor } from '@/logic/home/variant/variant'
import type { Session } from '@/types/apiContract'

describe('homeVariantFor — RM1 accueil, visiteur non connecté', () => {
  it("choisit l'état non connecté quand la session est null", () => {
    const noSession: Session = null

    expect(homeVariantFor(noSession)).toEqual({ kind: 'visitor' })
  })
})

describe('homeVariantFor — RM2 accueil, utilisateur connecté', () => {
  it("choisit l'état connecté avec le prénom porté par SessionUser.name", () => {
    const marcSession: Session = { user: { id: 'user-1', name: 'Marc', email: 'marc@x.com' } }

    expect(homeVariantFor(marcSession)).toEqual({ kind: 'member', firstName: 'Marc' })
  })
})
