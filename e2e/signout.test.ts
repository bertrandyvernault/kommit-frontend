import { expect, test } from '@playwright/test'

import { createTestAccount, expectMemberHome, expectNoArrivalToast, expectVisitorHome, signinThroughForm } from './helpers'

test.describe('Signout et fin de session (KOM-07)', () => {
  test.beforeEach(async ({ page, request }) => {
    const email = await createTestAccount(request)
    await signinThroughForm(page, email)
    await expectMemberHome(page)
    // Repartir d'une page `/` ouverte directement, sans le toast d'arrivée du signin.
    await page.goto('/')
    await expectMemberHome(page)
  })

  test('SM-14 : « Se déconnecter » repasse l\'accueil en non connecté, sans modale ni toast (RM5)', async ({ page }) => {
    await page.getByRole('banner').getByRole('button', { name: 'Se déconnecter' }).click()

    await expectVisitorHome(page)
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.getByRole('alertdialog')).toHaveCount(0)
    await expectNoArrivalToast(page)

    await page.reload()

    await expectVisitorHome(page)
  })

  test('SM-15 : session expirée, accueil non connecté sans aucun message (RM31)', async ({ page, context }) => {
    await context.clearCookies({ name: 'better-auth.session_token' })

    await page.reload()

    await expectVisitorHome(page)
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.getByRole('alertdialog')).toHaveCount(0)
    await expect(page.getByRole('alert')).toHaveCount(0)
    await expectNoArrivalToast(page)
  })
})
