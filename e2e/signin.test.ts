import { expect, test } from '@playwright/test'

import { createTestAccount, expectArrivalToast, expectMemberHome, PASSWORD } from './helpers'

test.describe('Signin (KOM-07)', () => {
  let email: string

  test.beforeEach(async ({ page, request }) => {
    email = await createTestAccount(request)
    await page.goto('/signin')
  })

  test('SM-5 : requête en cours, bouton désactivé avec spinner et nom accessible « Connexion en cours » (RM17)', async ({
    page,
  }) => {
    // Remplace le profil « 3G lente » des DevTools : la requête est retenue jusqu'à ce qu'on ait observé l'état en cours.
    let releaseSignin: () => void = () => {}
    const signinHeld = new Promise<void>((resolve) => (releaseSignin = resolve))
    await page.route('**/api/auth/sign-in/email', async (route) => {
      await signinHeld
      await route.continue()
    })

    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Mot de passe').fill(PASSWORD)
    await page.getByRole('button', { name: 'Me connecter' }).click()

    const pendingButton = page.getByRole('button', { name: 'Connexion en cours' })
    await expect(pendingButton).toBeVisible()
    await expect(pendingButton).toBeDisabled()
    await expect(page.getByText('Me connecter', { exact: true })).toHaveCount(0)
    await expect(page.getByText('Connexion en cours')).toHaveCount(0)

    releaseSignin()

    await expectMemberHome(page)
  })

  test('SM-6 : double-clic sur « Me connecter », une seule requête de signin (RM16)', async ({ page }) => {
    const signinRequests: string[] = []
    page.on('request', (request) => {
      if (request.method() === 'POST' && request.url().endsWith('/api/auth/sign-in/email')) {
        signinRequests.push(request.url())
      }
    })

    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Mot de passe').fill(PASSWORD)
    await page.getByRole('button', { name: 'Me connecter' }).dblclick()

    await expectMemberHome(page)
    expect(signinRequests).toHaveLength(1)
  })

  test('SM-8 : signin réussi, retour sur l\'accueil connecté qui tient au rechargement (RM12)', async ({ page }) => {
    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Mot de passe').fill(PASSWORD)

    await page.getByRole('button', { name: 'Me connecter' }).click()

    await expectMemberHome(page)

    await page.reload()

    await expectMemberHome(page)
  })

  test('SM-10 : toast « Content de te revoir, Marc. » à l\'arrivée après signin (RM4)', async ({ page }) => {
    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Mot de passe').fill(PASSWORD)

    await page.getByRole('button', { name: 'Me connecter' }).click()

    await expect(page).toHaveURL('/')
    await expectArrivalToast(page, 'Content de te revoir, Marc.')
  })
})
