// Hors contrat : routes de diagnostic temporaires, retirées au soir 3.
export type Health = {
  status: 'ok'
  uptime: number
  timestamp: string
}

export type DbHealth = { status: 'ok'; latencyMs: number } | { status: 'unavailable' }
