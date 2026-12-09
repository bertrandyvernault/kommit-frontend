import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router'

import HealthPage from '@/components/pages/Health/HealthPage'
import HomePage from '@/components/pages/Home/HomePage'
import SigninPage from '@/components/pages/Signin/SigninPage'
import SignupPage from '@/components/pages/Signup/SignupPage'
import { Toaster } from '@/components/ui/sonner'
import { routes } from '@/data/routes'
import { queryClient } from '@/lib/queryClient'

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.signup} element={<SignupPage />} />
          <Route path={routes.signin} element={<SigninPage />} />
          <Route path={routes.health} element={<HealthPage />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </QueryClientProvider>
  )
}
