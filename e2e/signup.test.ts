import { expect, test } from '@playwright/test'

import { expectArrivalToast, expectMemberHome, FIRST_NAME, PASSWORD, uniqueEmail } from './helpers'

const PASSWORD_ERROR = 'Le mot de passe doit contenir au moins 8 caractères.'

test.describe('Signup (KOM-07)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/signup')
  })

  test('SM-4 : erreur de format affichée à la soumission puis effacée pendant la saisie (RM30)', async ({ page }) => {
    const passwordField = page.getByLabel('Mot de passe*')

    await page.getByLabel('Prénom*').fill(FIRST_NAME)
    await page.getByLabel('Email*').fill('marc@test.dev')
    await passwordField.fill('abc')

    await expect(page.getByText(PASSWORD_ERROR)).toHaveCount(0)
    await expect(passwordField).not.toHaveAttribute('aria-invalid', 'true')

    await page.getByRole('button', { name: 'Créer un compte' }).click()

    await expect(passwordField).toHaveAttribute('aria-invalid', 'true')
    await expect(passwordField).toHaveAccessibleDescription(PASSWORD_ERROR)
    await expect(page).toHaveURL('/signup')

    // `End` ne déplace pas le curseur sous macOS : on le pose en fin de champ avant de compléter la saisie.
    await passwordField.focus()
    await passwordField.evaluate((field: HTMLInputElement) => field.setSelectionRange(field.value.length, field.value.length))
    await page.keyboard.type('defgh')

    await expect(passwordField).toHaveValue('abcdefgh')
    await expect(page.getByText(PASSWORD_ERROR)).toHaveCount(0)
    await expect(passwordField).not.toHaveAttribute('aria-invalid', 'true')
    await expect(page).toHaveURL('/signup')
  })

  test('SM-7 : signup réussi, retour sur l\'accueil connecté qui tient au rechargement (RM8)', async ({ page }) => {
    await page.getByLabel('Prénom*').fill(FIRST_NAME)
    await page.getByLabel('Email*').fill(uniqueEmail())
    await page.getByLabel('Mot de passe*').fill(PASSWORD)

    await page.getByRole('button', { name: 'Créer un compte' }).click()

    await expectMemberHome(page)

    await page.reload()

    await expectMemberHome(page)
  })

  test('SM-9 : toast « Bienvenue Marc, ton compte est créé. » à l\'arrivée après signup (RM3)', async ({ page }) => {
    await page.getByLabel('Prénom*').fill(FIRST_NAME)
    await page.getByLabel('Email*').fill(uniqueEmail())
    await page.getByLabel('Mot de passe*').fill(PASSWORD)

    await page.getByRole('button', { name: 'Créer un compte' }).click()

    await expect(page).toHaveURL('/')
    await expectArrivalToast(page, 'Bienvenue Marc, ton compte est créé.')
  })
})
