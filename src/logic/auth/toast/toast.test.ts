import { describe, expect, it } from 'vitest'

import { arrivalToastFor } from '@/logic/auth/toast/toast'

describe('arrivalToastFor — RM3, RM4 message du toast selon la page d’origine', () => {
  it('souhaite la bienvenue après une création de compte', () => {
    const signupOrigin = 'signup'
    const firstName = 'Marc'

    expect(arrivalToastFor(signupOrigin, firstName)).toBe('Bienvenue Marc, ton compte est créé.')
  })

  it('salue le retour après une connexion', () => {
    const signinOrigin = 'signin'
    const firstName = 'Marc'

    expect(arrivalToastFor(signinOrigin, firstName)).toBe('Content de te revoir, Marc.')
  })
})

describe('arrivalToastFor — RM24, RM25 pas de toast sans origine', () => {
  it("n'affiche aucun toast quand l'utilisateur n'arrive ni du signup ni du signin", () => {
    const noOrigin = null
    const firstName = 'Marc'

    expect(arrivalToastFor(noOrigin, firstName)).toBeNull()
  })
})
