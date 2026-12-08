import { LogOutIcon } from 'lucide-react'
import { Link } from 'react-router'

import HomeHero from '@/components/pages/Home/HomeHero'
import { Button, buttonVariants } from '@/components/ui/button'
import PageLayout from '@/components/ui/PageLayout'
import { home } from '@/data/home'
import { routes } from '@/data/routes'
import { site } from '@/data/site'

type HomePageProps = {
  firstName?: string
  onSignOut?: () => void
}

export default function HomePage({ firstName, onSignOut }: HomePageProps) {
  if (firstName) {
    return (
      <PageLayout
        headerActions={
          <Button variant="tertiary" size="nav" onClick={onSignOut}>
            <LogOutIcon aria-hidden />
            {site.nav.signout}
          </Button>
        }
      >
        <HomeHero title={home.member.title} highlight={`${firstName} ?`} subtitle={home.member.subtitle} />
      </PageLayout>
    )
  }

  return (
    <PageLayout
      headerActions={
        <>
          <Link to={routes.signin} className={buttonVariants({ variant: 'secondary', size: 'nav' })}>
            <span>{site.nav.signin}</span>
          </Link>
          <Link to={routes.signup} className={buttonVariants({ variant: 'primary', size: 'nav' })}>
            {site.nav.signup}
          </Link>
        </>
      }
    >
      <HomeHero title={home.visitor.title} highlight={home.visitor.highlight} subtitle={home.visitor.subtitle} />
    </PageLayout>
  )
}
