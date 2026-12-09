import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LogOutIcon } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { toast } from 'sonner'

import HomeHero from '@/components/pages/Home/HomeHero'
import { Button, buttonVariants } from '@/components/ui/button'
import PageLayout from '@/components/ui/PageLayout'
import { home } from '@/data/home'
import { routes } from '@/data/routes'
import { site } from '@/data/site'
import { fetchSession, sessionQueryKey, signOut } from '@/lib/api/auth'
import type { AuthMode } from '@/logic/auth/submit/submit'
import { arrivalToastFor } from '@/logic/auth/toast/toast'
import { homeVariantFor } from '@/logic/home/variant/variant'

type ArrivalState = { arrivalOrigin?: AuthMode } | null

export default function HomePage() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const location = useLocation()
  const sessionQuery = useQuery({ queryKey: sessionQueryKey, queryFn: fetchSession })
  const signOutMutation = useMutation({
    mutationFn: signOut,
    onSuccess: () => queryClient.setQueryData(sessionQueryKey, null),
  })

  // Session illisible (expirée, back injoignable) : on affiche l'accueil visiteur, sans message (RM31).
  const variant = sessionQuery.isPending ? null : homeVariantFor(sessionQuery.data ?? null)
  const arrivalOrigin = (location.state as ArrivalState)?.arrivalOrigin ?? null

  const memberFirstName = variant?.kind === 'member' ? variant.firstName : null

  useEffect(() => {
    if (memberFirstName === null || arrivalOrigin === null) return
    const message = arrivalToastFor(arrivalOrigin, memberFirstName)
    if (message) toast.success(message, { id: 'arrival' })
    // L'origine est effacée de l'historique : ni rechargement ni « retour » ne rejoue le toast (RM24).
    navigate(location.pathname, { replace: true, state: null })
  }, [memberFirstName, arrivalOrigin, navigate, location.pathname])

  if (variant === null) {
    return <PageLayout navbarActions={null}>{null}</PageLayout>
  }

  if (variant.kind === 'member') {
    return (
      <PageLayout
        navbarActions={
          <Button variant="tertiary" size="nav" onClick={() => signOutMutation.mutate()}>
            <LogOutIcon aria-hidden />
            {site.nav.signout}
          </Button>
        }
      >
        <HomeHero title={home.member.title} highlight={`${variant.firstName} ?`} subtitle={home.member.subtitle} />
      </PageLayout>
    )
  }

  return (
    <PageLayout
      navbarActions={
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
