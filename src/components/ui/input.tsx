import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-[43px] w-full min-w-0 rounded-control border border-b-2 border-field-border bg-page px-3 text-sm text-slate transition-colors outline-none placeholder:text-placeholder focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-warning",
        className
      )}
      {...props}
    />
  )
}

export { Input }
