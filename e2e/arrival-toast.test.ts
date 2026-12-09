import { expect, test } from '@playwright/test'

import {
  createTestAccount,
  expectArrivalToast,
  expectMemberHome,
  expectNoArrivalToast,
  signinThroughForm,
} from './helpers'

const SIGNIN_TOAST = 'Content de te revoir, Marc.'

test.describe('Toast d\'arrivée, pas de rejeu (KOM-07)', () => {
  let email: string

  test.beforeEach(async ({ request }) => {
    email = await createTestAccount(request)
  })

  test('SM-11 : pas de toast après rechargement de l\'accueil (RM24)', async ({ page }) => {
    await signinThroughForm(page, email)
    await expectArrivalToast(page, SIGNIN_TOAST)

    await page.reload()

    await expectMemberHome(page)
    await expectNoArrivalToast(page)
  })

  test('SM-12 : pas de toast après « Précédent » puis « Suivant » dans l\'historique (RM24)', async ({ page }) => {
    await signinThroughForm(page, email)
    await expectArrivalToast(page, SIGNIN_TOAST)
    // Le toast affiché à l'arrivée survit à la navigation SPA : on le ferme pour observer un éventuel rejeu.
    await page.getByRole('button', { name: 'Close toast' }).click()
    await expectNoArrivalToast(page)

    // Connecté, « Précédent » vers /signin renvoie aussitôt sur l'accueil.
    await page.goBack()
    await expect(page).toHaveURL('/')
    await expectMemberHome(page)
    await expectNoArrivalToast(page)

    await page.goForward()

    await expectMemberHome(page)
    await expectNoArrivalToast(page)
  })

  test('SM-13 : pas de toast à l\'ouverture directe de l\'accueil avec une session persistée (RM25)', async ({
    page,
    context,
  }) => {
    await signinThroughForm(page, email)
    await expectMemberHome(page)

    const newTab = await context.newPage()
    await newTab.goto('/')

    await expectMemberHome(newTab)
    await expectNoArrivalToast(newTab)
  })
})
