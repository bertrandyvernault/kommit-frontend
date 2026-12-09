import { expect, type APIRequestContext, type Page } from '@playwright/test'

export const API_URL = process.env.VITE_API_URL ?? 'http://localhost:3000'
export const FRONT_URL = 'http://localhost:5173'

export const FIRST_NAME = 'Marc'
export const PASSWORD = 'motdepasse123'
export const MEMBER_TITLE = "Qu'as-tu fait de beau aujourd'hui, Marc ?"
export const VISITOR_TITLE = 'Prêt(e) pour ton daily standup ?'

// Une adresse neuve à chaque appel : un 2e run ne bute pas sur EMAIL_ALREADY_EXISTS.
export const uniqueEmail = () => `marc.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@test.dev`

// Crée « le compte de test » directement sur l'API, hors du navigateur : la page reste non connectée.
export const createTestAccount = async (request: APIRequestContext) => {
  const email = uniqueEmail()
  const response = await request.post(`${API_URL}/api/auth/sign-up/email`, {
    headers: { Origin: FRONT_URL },
    data: { name: FIRST_NAME, email, password: PASSWORD },
  })
  expect(response.ok(), `création du compte de test : ${response.status()}`).toBe(true)
  return email
}

export const signinThroughForm = async (page: Page, email: string) => {
  await page.goto('/signin')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Mot de passe').fill(PASSWORD)
  await page.getByRole('button', { name: 'Me connecter' }).click()
}

export const expectMemberHome = async (page: Page) => {
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { level: 1, name: MEMBER_TITLE })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Se connecter' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Créer un compte' })).toHaveCount(0)
}

export const expectVisitorHome = async (page: Page) => {
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { level: 1, name: VISITOR_TITLE })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Se connecter' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Créer un compte' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toHaveCount(0)
}

// Le toast est attendu en haut à droite de la fenêtre, avec sa croix de fermeture.
export const expectArrivalToast = async (page: Page, message: string) => {
  const toastText = page.getByText(message, { exact: true })
  await expect(toastText).toBeVisible()
  await expect(page.getByRole('button', { name: 'Close toast' })).toBeVisible()

  const box = await toastText.boundingBox()
  const viewport = page.viewportSize()
  expect(box).not.toBeNull()
  expect(viewport).not.toBeNull()
  expect(box!.x + box!.width / 2).toBeGreaterThan(viewport!.width / 2)
  expect(box!.y + box!.height / 2).toBeLessThan(viewport!.height / 2)
}

export const expectNoArrivalToast = async (page: Page) => {
  await expect(page.getByText(`Content de te revoir, ${FIRST_NAME}.`)).toHaveCount(0)
  await expect(page.getByText(`Bienvenue ${FIRST_NAME}, ton compte est créé.`)).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Close toast' })).toHaveCount(0)
}
