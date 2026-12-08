import ConnectionCheck from '@/components/pages/Home/ConnectionCheck'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { home } from '@/data/home'
import { fetchDbHealth, fetchHealth } from '@/lib/api/health'
import { describeDbHealth, describeHealth } from '@/logic/health/message/message'

export default function Home() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-6">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{home.title}</CardTitle>
          <CardDescription>{home.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <ConnectionCheck
            label={home.serverCheck.label}
            check={async () => describeHealth(await fetchHealth())}
          />
          <ConnectionCheck
            label={home.dbCheck.label}
            check={async () => describeDbHealth(await fetchDbHealth())}
          />
        </CardContent>
      </Card>
    </main>
  )
}
