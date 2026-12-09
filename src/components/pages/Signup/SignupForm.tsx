import type { FormEvent } from 'react'

import FormError from '@/components/ui/FormError'
import SubmitButton from '@/components/ui/SubmitButton'
import TextField from '@/components/ui/TextField'
import { signup } from '@/data/signup'
import type { SignupValues } from '@/logic/auth/submit/submit'

type SignupFormProps = {
  values: SignupValues
  onChange: (field: keyof SignupValues, value: string) => void
  onSubmit: () => void
  errors?: { firstName?: string; email?: string; password?: string }
  formError?: string
  isSubmitDisabled: boolean
  isPending: boolean
  pendingLabel: string
}

export default function SignupForm({
  values,
  onChange,
  onSubmit,
  errors = {},
  formError,
  isSubmitDisabled,
  isPending,
  pendingLabel,
}: SignupFormProps) {
  const { fields } = signup

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex w-full flex-col gap-8">
      <TextField
        id="signup-first-name"
        name="firstName"
        autoComplete="given-name"
        label={fields.firstName.label}
        placeholder={fields.firstName.placeholder}
        error={errors.firstName}
        value={values.firstName}
        onChange={(event) => onChange('firstName', event.target.value)}
      />
      <TextField
        id="signup-email"
        name="email"
        type="email"
        autoComplete="email"
        label={fields.email.label}
        placeholder={fields.email.placeholder}
        error={errors.email}
        value={values.email}
        onChange={(event) => onChange('email', event.target.value)}
      />
      <TextField
        id="signup-password"
        name="password"
        type="password"
        autoComplete="new-password"
        label={fields.password.label}
        placeholder={fields.password.placeholder}
        error={errors.password}
        value={values.password}
        onChange={(event) => onChange('password', event.target.value)}
      />
      <FormError message={formError} />
      <SubmitButton
        label={signup.submit}
        pendingLabel={pendingLabel}
        isPending={isPending}
        isDisabled={isSubmitDisabled}
      />
    </form>
  )
}
