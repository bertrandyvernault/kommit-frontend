import type { SignupValues } from '@/logic/auth/submit/submit'

export type SignupFormatErrors = {
  isFirstNameInvalid: boolean
  isEmailInvalid: boolean
  isPasswordInvalid: boolean
}

const PASSWORD_MIN_LENGTH = 8
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+$/

const noFormatErrors: SignupFormatErrors = {
  isFirstNameInvalid: false,
  isEmailInvalid: false,
  isPasswordInvalid: false,
}

export function signupFormatErrors(values: SignupValues): SignupFormatErrors {
  return {
    isFirstNameInvalid: values.firstName.trim() === '',
    isEmailInvalid: !EMAIL_PATTERN.test(values.email),
    isPasswordInvalid: values.password.length < PASSWORD_MIN_LENGTH,
  }
}

// RM30 : rien avant la 1re soumission, puis les erreurs suivent la saisie.
export function visibleSignupFormatErrors(values: SignupValues, hasBeenSubmitted: boolean): SignupFormatErrors {
  return hasBeenSubmitted ? signupFormatErrors(values) : noFormatErrors
}

export function hasSignupFormatErrors(errors: SignupFormatErrors): boolean {
  return errors.isFirstNameInvalid || errors.isEmailInvalid || errors.isPasswordInvalid
}
