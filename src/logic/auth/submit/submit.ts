export type AuthMode = 'signin' | 'signup'

export type SigninValues = { email: string; password: string }

export type SignupValues = { firstName: string; email: string; password: string }

export type SignupBody = { name: string; email: string; password: string }

const isBlank = (value: string) => value.trim() === ''

export function isSigninSubmitDisabled(values: SigninValues, isPending: boolean): boolean {
  return isPending || isBlank(values.email) || isBlank(values.password)
}

export function isSignupSubmitDisabled(values: SignupValues, isPending: boolean): boolean {
  return isPending || isBlank(values.firstName) || isBlank(values.email) || isBlank(values.password)
}

// `name` est le champ natif de Better Auth qui porte le prénom (apiContract.ts).
export function signupBodyFor(values: SignupValues): SignupBody {
  return { name: values.firstName.trim(), email: values.email, password: values.password }
}
