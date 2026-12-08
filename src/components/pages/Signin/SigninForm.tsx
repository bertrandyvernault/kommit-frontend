import { Button } from '@/components/ui/button'
import TextField from '@/components/ui/TextField'
import { signin } from '@/data/signin'

type SigninFormProps = {
  isSubmitDisabled?: boolean
}

export default function SigninForm({ isSubmitDisabled = false }: SigninFormProps) {
  const { fields } = signin

  return (
    <form noValidate className="flex w-full flex-1 flex-col gap-5">
      <TextField
        id="signin-email"
        name="email"
        type="email"
        autoComplete="email"
        label={fields.email.label}
        placeholder={fields.email.placeholder}
      />
      <TextField
        id="signin-password"
        name="password"
        type="password"
        autoComplete="current-password"
        label={fields.password.label}
        placeholder={fields.password.placeholder}
      />
      <div className="flex-1" />
      <Button type="submit" variant="submit" size="block" disabled={isSubmitDisabled}>
        {signin.submit}
      </Button>
    </form>
  )
}
