import { describe, expect, it } from 'vitest'

import { isSigninSubmitDisabled, isSignupSubmitDisabled, signupBodyFor } from '@/logic/auth/submit/submit'

const isNotPending = false
const isPending = true

describe('isSigninSubmitDisabled — RM32 bouton « Me connecter » grisé si un champ est vide', () => {
  it('désactive le bouton quand les 2 champs sont vides', () => {
    const emptyValues = { email: '', password: '' }

    expect(isSigninSubmitDisabled(emptyValues, isNotPending)).toBe(true)
  })

  it("désactive le bouton quand l'email est vide", () => {
    const valuesWithoutEmail = { email: '', password: 'motdepasse' }

    expect(isSigninSubmitDisabled(valuesWithoutEmail, isNotPending)).toBe(true)
  })

  it('désactive le bouton quand le mot de passe est vide', () => {
    const valuesWithoutPassword = { email: 'marc@x.com', password: '' }

    expect(isSigninSubmitDisabled(valuesWithoutPassword, isNotPending)).toBe(true)
  })

  it("désactive le bouton quand l'email n'est fait que d'espaces", () => {
    const valuesWithBlankEmail = { email: '   ', password: 'motdepasse' }

    expect(isSigninSubmitDisabled(valuesWithBlankEmail, isNotPending)).toBe(true)
  })

  it("désactive le bouton quand le mot de passe n'est fait que d'espaces", () => {
    const valuesWithBlankPassword = { email: 'marc@x.com', password: '   ' }

    expect(isSigninSubmitDisabled(valuesWithBlankPassword, isNotPending)).toBe(true)
  })

  it('active le bouton quand les 2 champs sont remplis', () => {
    const filledValues = { email: 'marc@x.com', password: 'motdepasse' }

    expect(isSigninSubmitDisabled(filledValues, isNotPending)).toBe(false)
  })
})

describe('isSigninSubmitDisabled — RM10, RM11, RM20 aucun critère de format au signin', () => {
  it('active le bouton avec un email mal formé et un mot de passe court, du moment qu’ils sont remplis', () => {
    const malformedButFilledValues = { email: 'pas-un-email', password: 'abc' }

    expect(isSigninSubmitDisabled(malformedButFilledValues, isNotPending)).toBe(false)
  })
})

describe('isSignupSubmitDisabled — RM33 bouton « Créer un compte » grisé si un champ requis est vide', () => {
  it('désactive le bouton quand les 3 champs sont vides', () => {
    const emptyValues = { firstName: '', email: '', password: '' }

    expect(isSignupSubmitDisabled(emptyValues, isNotPending)).toBe(true)
  })

  it('désactive le bouton quand le prénom est vide', () => {
    const valuesWithoutFirstName = { firstName: '', email: 'marc@x.com', password: 'motdepasse' }

    expect(isSignupSubmitDisabled(valuesWithoutFirstName, isNotPending)).toBe(true)
  })

  it("désactive le bouton quand l'email est vide", () => {
    const valuesWithoutEmail = { firstName: 'Marc', email: '', password: 'motdepasse' }

    expect(isSignupSubmitDisabled(valuesWithoutEmail, isNotPending)).toBe(true)
  })

  it('désactive le bouton quand le mot de passe est vide', () => {
    const valuesWithoutPassword = { firstName: 'Marc', email: 'marc@x.com', password: '' }

    expect(isSignupSubmitDisabled(valuesWithoutPassword, isNotPending)).toBe(true)
  })

  it("désactive le bouton quand le prénom n'est fait que d'espaces", () => {
    const valuesWithBlankFirstName = { firstName: '   ', email: 'marc@x.com', password: 'motdepasse' }

    expect(isSignupSubmitDisabled(valuesWithBlankFirstName, isNotPending)).toBe(true)
  })

  it('active le bouton quand les 3 champs sont remplis', () => {
    const filledValues = { firstName: 'Marc', email: 'marc@x.com', password: 'motdepasse' }

    expect(isSignupSubmitDisabled(filledValues, isNotPending)).toBe(false)
  })

  it('active le bouton avec des valeurs remplies mais mal formées : la validation à la soumission prend le relais', () => {
    const malformedButFilledValues = { firstName: 'Marc', email: 'pas-un-email', password: 'abc' }

    expect(isSignupSubmitDisabled(malformedButFilledValues, isNotPending)).toBe(false)
  })
})

describe('RM17 état de chargement du bouton', () => {
  it('désactive « Me connecter » pendant un appel signin, même avec les champs remplis', () => {
    const filledSigninValues = { email: 'marc@x.com', password: 'motdepasse' }

    expect(isSigninSubmitDisabled(filledSigninValues, isPending)).toBe(true)
  })

  it('désactive « Créer un compte » pendant un appel signup, même avec les champs remplis', () => {
    const filledSignupValues = { firstName: 'Marc', email: 'marc@x.com', password: 'motdepasse' }

    expect(isSignupSubmitDisabled(filledSignupValues, isPending)).toBe(true)
  })
})

describe('signupBodyFor — RM10 prénom trimé envoyé au serveur', () => {
  it('trime le prénom et reprend email et mot de passe tels quels', () => {
    const valuesWithPaddedFirstName = { firstName: '  Marc  ', email: 'marc@x.com', password: 'motdepasse' }

    expect(signupBodyFor(valuesWithPaddedFirstName)).toEqual({
      name: 'Marc',
      email: 'marc@x.com',
      password: 'motdepasse',
    })
  })
})
