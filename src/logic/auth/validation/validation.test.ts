import { describe, expect, it } from 'vitest'

import { signupFormatErrors, visibleSignupFormatErrors } from '@/logic/auth/validation/validation'

const validValues = { firstName: 'Marc', email: 'marc@x.com', password: 'motdepasse' }
const noFormatErrors = { isFirstNameInvalid: false, isEmailInvalid: false, isPasswordInvalid: false }

describe('signupFormatErrors — RM10, RM11, RM20 critères de validation du signup', () => {
  it('ne signale aucune erreur quand les 3 critères sont respectés', () => {
    const wellFormedValues = validValues

    expect(signupFormatErrors(wellFormedValues)).toEqual(noFormatErrors)
  })

  describe('prénom trimé non vide', () => {
    it('signale un prénom vide', () => {
      const valuesWithEmptyFirstName = { ...validValues, firstName: '' }

      expect(signupFormatErrors(valuesWithEmptyFirstName).isFirstNameInvalid).toBe(true)
    })

    it("signale un prénom fait uniquement d'espaces", () => {
      const valuesWithBlankFirstName = { ...validValues, firstName: '   ' }

      expect(signupFormatErrors(valuesWithBlankFirstName).isFirstNameInvalid).toBe(true)
    })

    it('accepte un prénom entouré d’espaces, non vide après trim', () => {
      const valuesWithPaddedFirstName = { ...validValues, firstName: '  Marc  ' }

      expect(signupFormatErrors(valuesWithPaddedFirstName).isFirstNameInvalid).toBe(false)
    })
  })

  describe('email bien formé', () => {
    it('signale un email vide', () => {
      const valuesWithEmptyEmail = { ...validValues, email: '' }

      expect(signupFormatErrors(valuesWithEmptyEmail).isEmailInvalid).toBe(true)
    })

    it('signale un email sans @', () => {
      const valuesWithoutAt = { ...validValues, email: 'marcx.com' }

      expect(signupFormatErrors(valuesWithoutAt).isEmailInvalid).toBe(true)
    })

    it('signale un email sans partie locale', () => {
      const valuesWithoutLocalPart = { ...validValues, email: '@x.com' }

      expect(signupFormatErrors(valuesWithoutLocalPart).isEmailInvalid).toBe(true)
    })

    it('signale un email sans domaine', () => {
      const valuesWithoutDomain = { ...validValues, email: 'marc@' }

      expect(signupFormatErrors(valuesWithoutDomain).isEmailInvalid).toBe(true)
    })

    it('accepte un email bien formé', () => {
      const valuesWithWellFormedEmail = { ...validValues, email: 'jean.dev@gmail.com' }

      expect(signupFormatErrors(valuesWithWellFormedEmail).isEmailInvalid).toBe(false)
    })
  })

  describe('mot de passe d’au moins 8 caractères', () => {
    it('signale un mot de passe de 7 caractères', () => {
      const valuesWith7CharPassword = { ...validValues, password: '1234567' }

      expect(signupFormatErrors(valuesWith7CharPassword).isPasswordInvalid).toBe(true)
    })

    it('accepte un mot de passe de exactement 8 caractères', () => {
      const valuesWith8CharPassword = { ...validValues, password: '12345678' }

      expect(signupFormatErrors(valuesWith8CharPassword).isPasswordInvalid).toBe(false)
    })

    it('signale un mot de passe vide', () => {
      const valuesWithEmptyPassword = { ...validValues, password: '' }

      expect(signupFormatErrors(valuesWithEmptyPassword).isPasswordInvalid).toBe(true)
    })
  })

  it('signale les 3 erreurs à la fois quand aucun critère n’est respecté', () => {
    const allInvalidValues = { firstName: '  ', email: 'pas-un-email', password: 'abc' }

    expect(signupFormatErrors(allInvalidValues)).toEqual({
      isFirstNameInvalid: true,
      isEmailInvalid: true,
      isPasswordInvalid: true,
    })
  })
})

describe('visibleSignupFormatErrors — RM30 affichage des erreurs au signup', () => {
  const allInvalidValues = { firstName: '  ', email: 'pas-un-email', password: 'abc' }

  it("n'affiche aucune erreur avant la 1re soumission, même avec des valeurs invalides", () => {
    const hasBeenSubmitted = false

    expect(visibleSignupFormatErrors(allInvalidValues, hasBeenSubmitted)).toEqual(noFormatErrors)
  })

  it('affiche les erreurs de format à la 1re soumission', () => {
    const hasBeenSubmitted = true

    expect(visibleSignupFormatErrors(allInvalidValues, hasBeenSubmitted)).toEqual({
      isFirstNameInvalid: true,
      isEmailInvalid: true,
      isPasswordInvalid: true,
    })
  })

  it("retire l'erreur d'un champ corrigé pendant la saisie, après la soumission", () => {
    const valuesWithCorrectedEmail = { ...allInvalidValues, email: 'marc@x.com' }
    const hasBeenSubmitted = true

    expect(visibleSignupFormatErrors(valuesWithCorrectedEmail, hasBeenSubmitted)).toEqual({
      isFirstNameInvalid: true,
      isEmailInvalid: false,
      isPasswordInvalid: true,
    })
  })

  it("fait apparaître l'erreur d'un champ devenu invalide pendant la saisie, après la soumission", () => {
    const valuesWithBrokenPassword = { ...validValues, password: '1234567' }
    const hasBeenSubmitted = true

    expect(visibleSignupFormatErrors(valuesWithBrokenPassword, hasBeenSubmitted)).toEqual({
      isFirstNameInvalid: false,
      isEmailInvalid: false,
      isPasswordInvalid: true,
    })
  })
})
