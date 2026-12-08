import type { ApiError } from '@/types/apiContract'

export type ErrorPlacement = { target: 'email' | 'form'; message: string }

export function errorPlacementFor(_error: ApiError): ErrorPlacement {
  return { target: 'form', message: '' }
}
