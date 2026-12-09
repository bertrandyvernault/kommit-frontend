import { signup } from '@/data/signup'
import type { SignupFormatErrors } from '@/logic/auth/validation/validation'
import type { ApiError } from '@/types/apiContract'

export type ErrorPlacement = { target: 'email' | 'form'; message: string }

export type SignupFieldErrors = { firstName?: string; email?: string; password?: string }

export function errorPlacementFor(error: ApiError): ErrorPlacement {
  return { target: error.code === 'EMAIL_ALREADY_EXISTS' ? 'email' : 'form', message: error.message }
}

// Sous l'email, l'erreur de format passe avant l'erreur serveur.
export function signupFieldErrors(
  formatErrors: SignupFormatErrors,
  serverError: ErrorPlacement | null,
): SignupFieldErrors {
  const serverEmailError = serverError?.target === 'email' ? serverError.message : undefined

  return {
    firstName: formatErrors.isFirstNameInvalid ? signup.errors.firstName : undefined,
    email: formatErrors.isEmailInvalid ? signup.errors.email : serverEmailError,
    password: formatErrors.isPasswordInvalid ? signup.errors.password : undefined,
  }
}
