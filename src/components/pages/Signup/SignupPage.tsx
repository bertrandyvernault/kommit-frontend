import { Link } from 'react-router'

import SignupForm from '@/components/pages/Signup/SignupForm'
import AuthCard from '@/components/ui/AuthCard'
import { buttonVariants } from '@/components/ui/button'
import PageLayout from '@/components/ui/PageLayout'
import { routes } from '@/data/routes'
import { signup } from '@/data/signup'
import { site } from '@/data/site'

export default function SignupPage() {
  return (
    <PageLayout
      headerActions={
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
          <SignupForm />
        </AuthCard>
      </div>
    </PageLayout>
  )
}
