import { Loader2Icon } from 'lucide-react'

import { Button } from '@/components/ui/button'

type SubmitButtonProps = {
  label: string
  pendingLabel: string
  isPending: boolean
  isDisabled: boolean
}

export default function SubmitButton({ label, pendingLabel, isPending, isDisabled }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      variant="submit"
      size="block"
      disabled={isDisabled}
      aria-label={isPending ? pendingLabel : undefined}
    >
      {isPending ? <Loader2Icon className="size-5 animate-spin" aria-hidden /> : label}
    </Button>
  )
}
