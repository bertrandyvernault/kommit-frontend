import { Link } from 'react-router'

import SigninForm from '@/components/pages/Signin/SigninForm'
import AuthCard from '@/components/ui/AuthCard'
import { buttonVariants } from '@/components/ui/button'
import PageLayout from '@/components/ui/PageLayout'
import { routes } from '@/data/routes'
import { signin } from '@/data/signin'
import { site } from '@/data/site'

export default function SigninPage() {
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
          <SigninForm />
        </AuthCard>
      </div>
    </PageLayout>
  )
}
