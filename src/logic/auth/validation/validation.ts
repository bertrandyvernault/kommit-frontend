import type { SignupValues } from '@/logic/auth/submit/submit'

export type SignupFormatErrors = {
  isFirstNameInvalid: boolean
  isEmailInvalid: boolean
  isPasswordInvalid: boolean
}

export function signupFormatErrors(_values: SignupValues): SignupFormatErrors {
  return { isFirstNameInvalid: false, isEmailInvalid: false, isPasswordInvalid: false }
}

export function visibleSignupFormatErrors(
  _values: SignupValues,
  _hasBeenSubmitted: boolean,
): SignupFormatErrors {
  return { isFirstNameInvalid: false, isEmailInvalid: false, isPasswordInvalid: false }
}
