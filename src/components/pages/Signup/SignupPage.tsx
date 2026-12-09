import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'

import SignupForm from '@/components/pages/Signup/SignupForm'
import AuthCard from '@/components/ui/AuthCard'
import { buttonVariants } from '@/components/ui/button'
import PageLayout from '@/components/ui/PageLayout'
import { routes } from '@/data/routes'
import { signup } from '@/data/signup'
import { site } from '@/data/site'
import { ApiRequestError } from '@/lib/api/apiClient'
import { sessionQueryKey, signUp } from '@/lib/api/auth'
import { errorPlacementFor } from '@/logic/auth/error/error'
import { isSignupSubmitDisabled, pendingAriaLabelFor, type SignupValues } from '@/logic/auth/submit/submit'
import {
  hasSignupFormatErrors,
  signupFormatErrors,
  visibleSignupFormatErrors,
} from '@/logic/auth/validation/validation'

const emptyValues: SignupValues = { firstName: '', email: '', password: '' }

export default function SignupPage() {
  const [values, setValues] = useState(emptyValues)
  const [hasBeenSubmitted, setHasBeenSubmitted] = useState(false)
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  // RM16 : le 2e clic d'un double-clic arrive avant le re-rendu qui désactive le bouton.
  const isSubmittingRef = useRef(false)

  const mutation = useMutation({
    onSettled: () => {
      isSubmittingRef.current = false
    },
    mutationFn: signUp,
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: sessionQueryKey })
      navigate(routes.home, { state: { arrivalOrigin: 'signup' } })
    },
  })

  const formatErrors = visibleSignupFormatErrors(values, hasBeenSubmitted)
  const serverError = mutation.error instanceof ApiRequestError ? errorPlacementFor(mutation.error.apiError) : null

  const handleSubmit = () => {
    setHasBeenSubmitted(true)
    if (hasSignupFormatErrors(signupFormatErrors(values)) || isSubmittingRef.current) return
    isSubmittingRef.current = true
    mutation.mutate({ name: values.firstName.trim(), email: values.email, password: values.password })
  }

  return (
    <PageLayout
      navbarActions={
        <Link to={routes.signin} className={buttonVariants({ variant: 'secondary', size: 'nav' })}>
          <span>{site.nav.signin}</span>
        </Link>
      }
    >
      <div className="flex w-full flex-col items-center px-4 pt-8 pb-16 md:pt-[218px]">
        <AuthCard
          title={signup.title}
          switchPrompt={signup.switchPrompt}
          switchLink={{ label: signup.switchLink, to: routes.signin }}
        >
          <SignupForm
            values={values}
            onChange={(field, value) => setValues((current) => ({ ...current, [field]: value }))}
            onSubmit={handleSubmit}
            errors={{
              firstName: formatErrors.isFirstNameInvalid ? signup.errors.firstName : undefined,
              email: formatErrors.isEmailInvalid
                ? signup.errors.email
                : serverError?.target === 'email'
                  ? serverError.message
                  : undefined,
              password: formatErrors.isPasswordInvalid ? signup.errors.password : undefined,
            }}
            formError={serverError?.target === 'form' ? serverError.message : undefined}
            isSubmitDisabled={isSignupSubmitDisabled(values, mutation.isPending)}
            isPending={mutation.isPending}
            pendingLabel={pendingAriaLabelFor('signup')}
          />
        </AuthCard>
      </div>
    </PageLayout>
  )
}
