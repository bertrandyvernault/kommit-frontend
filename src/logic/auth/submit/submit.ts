import { signin } from '@/data/signin'
import { signup } from '@/data/signup'

export type AuthMode = 'signin' | 'signup'

export type SigninValues = { email: string; password: string }

export type SignupValues = { firstName: string; email: string; password: string }

const isBlank = (value: string) => value.trim() === ''

export function isSigninSubmitDisabled(values: SigninValues, isPending: boolean): boolean {
  return isPending || isBlank(values.email) || isBlank(values.password)
}

export function isSignupSubmitDisabled(values: SignupValues, isPending: boolean): boolean {
  return isPending || isBlank(values.firstName) || isBlank(values.email) || isBlank(values.password)
}

export function pendingAriaLabelFor(mode: AuthMode): string {
  return mode === 'signin' ? signin.pending : signup.pending
}
