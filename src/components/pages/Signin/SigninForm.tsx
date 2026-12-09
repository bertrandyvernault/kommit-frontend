import type { FormEvent } from 'react'

import FormError from '@/components/ui/FormError'
import SubmitButton from '@/components/ui/SubmitButton'
import TextField from '@/components/ui/TextField'
import { signin } from '@/data/signin'
import type { SigninValues } from '@/logic/auth/submit/submit'

type SigninFormProps = {
  values: SigninValues
  onChange: (field: keyof SigninValues, value: string) => void
  onSubmit: () => void
  formError?: string
  isSubmitDisabled: boolean
  isPending: boolean
  pendingLabel: string
}

export default function SigninForm({
  values,
  onChange,
  onSubmit,
  formError,
  isSubmitDisabled,
  isPending,
  pendingLabel,
}: SigninFormProps) {
  const { fields } = signin

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex w-full flex-1 flex-col gap-5">
      <TextField
        id="signin-email"
        name="email"
        type="email"
        autoComplete="email"
        label={fields.email.label}
        placeholder={fields.email.placeholder}
        value={values.email}
        onChange={(event) => onChange('email', event.target.value)}
      />
      <TextField
        id="signin-password"
        name="password"
        type="password"
        autoComplete="current-password"
        label={fields.password.label}
        placeholder={fields.password.placeholder}
        value={values.password}
        onChange={(event) => onChange('password', event.target.value)}
      />
      <div className="flex-1" />
      <FormError message={formError} />
      <SubmitButton
        label={signin.submit}
        pendingLabel={pendingLabel}
        isPending={isPending}
        isDisabled={isSubmitDisabled}
      />
    </form>
  )
}
