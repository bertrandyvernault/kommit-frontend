import { getJson, postJson } from '@/lib/api/apiClient'
import type { Session, SessionUser } from '@/types/apiContract'

export const sessionQueryKey = ['session'] as const

export type SignUpBody = { name: string; email: string; password: string }
export type SignInBody = { email: string; password: string }

export const signUp = (body: SignUpBody) => postJson('/api/auth/sign-up/email', body)

export const signIn = (body: SignInBody) => postJson('/api/auth/sign-in/email', body)

export const signOut = () => postJson('/api/auth/sign-out')

// Better Auth renvoie `{ session, user }` ou `null` : on ne garde que ce que le contrat expose.
export const fetchSession = async (): Promise<Session> => {
  const body = await getJson<{ user: SessionUser } | null>('/api/auth/get-session')
  return body === null ? null : { user: body.user }
}
