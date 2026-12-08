import { Button } from '@/components/ui/button'
import TextField from '@/components/ui/TextField'
import { signup } from '@/data/signup'

type SignupFormProps = {
  errors?: { firstName?: string; email?: string; password?: string }
  isSubmitDisabled?: boolean
}

export default function SignupForm({ errors = {}, isSubmitDisabled = false }: SignupFormProps) {
  const { fields } = signup

  return (
    <form noValidate className="flex w-full flex-col gap-8">
      <TextField
        id="signup-first-name"
        name="firstName"
        autoComplete="given-name"
        label={fields.firstName.label}
        placeholder={fields.firstName.placeholder}
        error={errors.firstName}
      />
      <TextField
        id="signup-email"
        name="email"
        type="email"
        autoComplete="email"
        label={fields.email.label}
        placeholder={fields.email.placeholder}
        error={errors.email}
      />
      <TextField
        id="signup-password"
        name="password"
        type="password"
        autoComplete="new-password"
        label={fields.password.label}
        placeholder={fields.password.placeholder}
        error={errors.password}
      />
      <Button type="submit" variant="submit" size="block" disabled={isSubmitDisabled}>
        {signup.submit}
      </Button>
    </form>
  )
}
