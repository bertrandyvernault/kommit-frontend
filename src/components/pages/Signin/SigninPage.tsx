import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'

import SigninForm from '@/components/pages/Signin/SigninForm'
import AuthCard from '@/components/ui/AuthCard'
import { buttonVariants } from '@/components/ui/button'
import PageLayout from '@/components/ui/PageLayout'
import { routes } from '@/data/routes'
import { signin } from '@/data/signin'
import { site } from '@/data/site'
import { ApiRequestError } from '@/lib/api/apiClient'
import { sessionQueryKey, signIn } from '@/lib/api/auth'
import { errorPlacementFor } from '@/logic/auth/error/error'
import { isSigninSubmitDisabled, pendingAriaLabelFor, type SigninValues } from '@/logic/auth/submit/submit'

const emptyValues: SigninValues = { email: '', password: '' }

export default function SigninPage() {
  const [values, setValues] = useState(emptyValues)
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  // RM16 : le 2e clic d'un double-clic arrive avant le re-rendu qui désactive le bouton.
  const isSubmittingRef = useRef(false)

  const mutation = useMutation({
    onSettled: () => {
      isSubmittingRef.current = false
    },
    mutationFn: signIn,
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: sessionQueryKey })
      navigate(routes.home, { state: { arrivalOrigin: 'signin' } })
    },
  })

  const isSubmitDisabled = isSigninSubmitDisabled(values, mutation.isPending)
  const serverError = mutation.error instanceof ApiRequestError ? errorPlacementFor(mutation.error.apiError) : null

  const handleSubmit = () => {
    if (isSubmitDisabled || isSubmittingRef.current) return
    isSubmittingRef.current = true
    mutation.mutate(values)
  }

  return (
    <PageLayout
      navbarActions={
        <Link to={routes.signup} className={buttonVariants({ variant: 'primary', size: 'nav' })}>
          {site.nav.signup}
        </Link>
      }
    >
      <div className="flex w-full flex-col items-center px-4 pt-8 pb-16 md:pt-[218px]">
        <AuthCard
          title={signin.title}
          switchPrompt={signin.switchPrompt}
          switchLink={{ label: signin.switchLink, to: routes.signup, trailing: '.' }}
        >
          <SigninForm
            values={values}
            onChange={(field, value) => setValues((current) => ({ ...current, [field]: value }))}
            onSubmit={handleSubmit}
            formError={serverError?.message}
            isSubmitDisabled={isSubmitDisabled}
            isPending={mutation.isPending}
            pendingLabel={pendingAriaLabelFor('signin')}
          />
        </AuthCard>
      </div>
    </PageLayout>
  )
}
