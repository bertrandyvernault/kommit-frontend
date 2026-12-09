import { describe, expect, it } from 'vitest'

import { errorPlacementFor, signupFieldErrors } from '@/logic/auth/error/error'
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

describe('signupFieldErrors — RM30, RM9 message affiché sous chaque champ du signup', () => {
  const noFormatErrors = { isFirstNameInvalid: false, isEmailInvalid: false, isPasswordInvalid: false }
  const emailTakenPlacement = { target: 'email' as const, message: 'Un compte avec cet email existe déjà' }

  it("n'affiche rien sans erreur de format ni erreur serveur", () => {
    const noServerError = null

    expect(signupFieldErrors(noFormatErrors, noServerError)).toEqual({
      firstName: undefined,
      email: undefined,
      password: undefined,
    })
  })

  it('affiche le message de format sous chaque champ invalide', () => {
    const allFormatErrors = { isFirstNameInvalid: true, isEmailInvalid: true, isPasswordInvalid: true }
    const noServerError = null

    expect(signupFieldErrors(allFormatErrors, noServerError)).toEqual({
      firstName: 'Le prénom est requis.',
      email: "L'email n'est pas valide.",
      password: 'Le mot de passe doit contenir au moins 8 caractères.',
    })
  })

  it("affiche l'erreur serveur EMAIL_ALREADY_EXISTS sous l'email", () => {
    const fieldErrorsWithEmailTaken = signupFieldErrors(noFormatErrors, emailTakenPlacement)

    expect(fieldErrorsWithEmailTaken.email).toBe('Un compte avec cet email existe déjà')
  })

  it("fait passer l'erreur de format de l'email avant l'erreur serveur", () => {
    const emailFormatError = { ...noFormatErrors, isEmailInvalid: true }

    expect(signupFieldErrors(emailFormatError, emailTakenPlacement).email).toBe("L'email n'est pas valide.")
  })

  it("n'affiche pas sous l'email une erreur serveur destinée au formulaire", () => {
    const formPlacement = { target: 'form' as const, message: 'La saisie est invalide' }

    expect(signupFieldErrors(noFormatErrors, formPlacement).email).toBeUndefined()
  })
})
