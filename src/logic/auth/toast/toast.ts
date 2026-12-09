import { signin } from '@/data/signin'
import { signup } from '@/data/signup'
import type { AuthMode } from '@/logic/auth/submit/submit'

export function arrivalToastFor(origin: AuthMode | null, firstName: string): string | null {
  if (origin === null) return null
  return origin === 'signup' ? signup.arrivalToast(firstName) : signin.arrivalToast(firstName)
}
