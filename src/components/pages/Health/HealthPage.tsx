import ConnectionCheck from '@/components/pages/Health/ConnectionCheck'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { health } from '@/data/health'
import { fetchDbHealth, fetchHealth } from '@/lib/api/health'
import { describeDbHealth, describeHealth } from '@/logic/health/message/message'

export default function HealthPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-6">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{health.title}</CardTitle>
          <CardDescription>{health.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <ConnectionCheck
            label={health.serverCheck.label}
            check={async () => describeHealth(await fetchHealth())}
          />
          <ConnectionCheck
            label={health.dbCheck.label}
            check={async () => describeDbHealth(await fetchDbHealth())}
          />
        </CardContent>
      </Card>
    </main>
  )
}
