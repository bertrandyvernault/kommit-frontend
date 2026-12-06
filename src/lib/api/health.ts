import { getJson } from '@/lib/api/apiClient'
import type { DbHealth, Health } from '@/types/health'

export const fetchHealth = () => getJson<Health>('/health')

// /db-health répond 503 avec un corps DbHealth quand la base ne répond pas.
export const fetchDbHealth = () => getJson<DbHealth>('/db-health', [200, 503])
