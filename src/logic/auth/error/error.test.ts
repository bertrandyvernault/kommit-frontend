import { describe, expect, it } from 'vitest'

import { errorPlacementFor } from '@/logic/auth/error/error'
import type { ApiError } from '@/types/apiContract'

describe('errorPlacementFor — RM9, RM13 erreur métier, emplacement selon le code', () => {
  it('affiche EMAIL_ALREADY_EXISTS sous le champ email, avec le message du serveur', () => {
    const emailTakenError: ApiError = {
      code: 'EMAIL_ALREADY_EXISTS',
      message: 'Un compte avec cet email existe déjà',
    }

    expect(errorPlacementFor(emailTakenError)).toEqual({
      target: 'email',
      message: 'Un compte avec cet email existe déjà',
    })
  })

  it('affiche INVALID_CREDENTIALS en message global du formulaire, avec le message du serveur', () => {
    const badCredentialsError: ApiError = {
      code: 'INVALID_CREDENTIALS',
      message: 'Email ou mot de passe incorrect',
    }

    expect(errorPlacementFor(badCredentialsError)).toEqual({
      target: 'form',
      message: 'Email ou mot de passe incorrect',
    })
  })

  it('affiche tout autre code en message global du formulaire, avec le message du serveur', () => {
    const validationError: ApiError = {
      code: 'VALIDATION_ERROR',
      message: 'Le mot de passe doit faire au moins 8 caractères',
    }

    expect(errorPlacementFor(validationError)).toEqual({
      target: 'form',
      message: 'Le mot de passe doit faire au moins 8 caractères',
    })
  })
})
