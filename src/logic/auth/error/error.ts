import type { ApiError } from '@/types/apiContract'

export type ErrorPlacement = { target: 'email' | 'form'; message: string }

export function errorPlacementFor(error: ApiError): ErrorPlacement {
  return { target: error.code === 'EMAIL_ALREADY_EXISTS' ? 'email' : 'form', message: error.message }
}
