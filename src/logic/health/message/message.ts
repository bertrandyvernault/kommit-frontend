import type { DbHealth, Health } from '@/types/health'

export type CheckResult = { isOk: boolean; message: string }

export const describeHealth = (health: Health): CheckResult => ({
  isOk: true,
  message: `Serveur joignable (en ligne depuis ${Math.round(health.uptime)} s).`,
})

export const describeDbHealth = (dbHealth: DbHealth): CheckResult =>
  dbHealth.status === 'ok'
    ? { isOk: true, message: `Base de données joignable (${dbHealth.latencyMs} ms).` }
    : { isOk: false, message: 'Le serveur répond, mais pas la base de données.' }
