import { describe, expect, it } from 'vitest'

import { composeMemberGreeting } from '@/logic/home/greeting/greeting'

describe('composeMemberGreeting — RM2 titre de l’accueil connecté', () => {
  it('compose le titre avec le prénom', () => {
    const firstName = 'Marc'

    expect(composeMemberGreeting(firstName)).toBe("Qu'as-tu fait de beau aujourd'hui, Marc ?")
  })

  it('reprend un prénom composé tel quel', () => {
    const composedFirstName = 'Jean-Marc'

    expect(composeMemberGreeting(composedFirstName)).toBe("Qu'as-tu fait de beau aujourd'hui, Jean-Marc ?")
  })
})
