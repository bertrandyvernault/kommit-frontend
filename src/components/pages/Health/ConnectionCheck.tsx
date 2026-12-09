import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { health } from '@/data/health'
import type { CheckResult } from '@/logic/health/message/message'

type ConnectionCheckProps = {
  label: string
  check: () => Promise<CheckResult>
}

export default function ConnectionCheck({ label, check }: ConnectionCheckProps) {
  const [isChecking, setIsChecking] = useState(false)
  const [result, setResult] = useState<CheckResult | null>(null)

  const handleClick = async () => {
    setIsChecking(true)
    setResult(null)
    try {
      setResult(await check())
    } catch {
      setResult({ isOk: false, message: health.unreachable })
    } finally {
      setIsChecking(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button size="lg" onClick={handleClick} disabled={isChecking}>
        {isChecking ? health.loading : label}
      </Button>
      {result && (
        <p role="status" className={`text-center text-sm ${result.isOk ? 'text-emerald-600' : 'text-destructive'}`}>
          {result.message}
        </p>
      )}
    </div>
  )
}
