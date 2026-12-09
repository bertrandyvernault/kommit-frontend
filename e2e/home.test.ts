import { expect, test } from '@playwright/test'

import { expectVisitorHome } from './helpers'

test.describe('Accueil et navigation (KOM-07)', () => {
  test('SM-1 : le lien « ViDev » du footer ouvre la chaîne YouTube dans un nouvel onglet (RM15)', async ({
    page,
    context,
  }) => {
    await page.goto('/')
    await expectVisitorHome(page)
    // On n'attend que l'URL du nouvel onglet : la page YouTube elle-même n'est pas chargée.
    await context.route('https://www.youtube.com/**', (route) => route.fulfill({ status: 200, body: 'ViDev' }))

    const [newTab] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('contentinfo').getByRole('link', { name: 'ViDev' }).click(),
    ])

    await expect(newTab).toHaveURL('https://www.youtube.com/@videv9858')
    await expectVisitorHome(page)
  })

  test('SM-2 : « Créer un compte » du header mène au signup (RM6)', async ({ page }) => {
    await page.goto('/')
    await expectVisitorHome(page)

    await page.getByRole('banner').getByRole('link', { name: 'Créer un compte' }).click()

    await expect(page).toHaveURL('/signup')
    await expect(page.getByRole('heading', { level: 1, name: 'Créer un compte' })).toBeVisible()
    await expect(page.getByLabel('Prénom*')).toBeVisible()
    await expect(page.getByLabel('Email*')).toBeVisible()
    await expect(page.getByLabel('Mot de passe*')).toBeVisible()
  })

  test('SM-3 : « Se connecter » du header mène au signin (RM7)', async ({ page }) => {
    await page.goto('/')
    await expectVisitorHome(page)

    await page.getByRole('banner').getByRole('link', { name: 'Se connecter' }).click()

    await expect(page).toHaveURL('/signin')
    await expect(page.getByRole('heading', { level: 1, name: 'Se connecter' })).toBeVisible()
    await expect(page.getByLabel('Email', { exact: true })).toBeVisible()
    await expect(page.getByLabel('Mot de passe', { exact: true })).toBeVisible()
  })
})
