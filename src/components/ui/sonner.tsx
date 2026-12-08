import { CircleCheckIcon, XIcon } from "lucide-react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      position="top-right"
      closeButton
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-6" />,
        close: <XIcon className="size-6" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-max items-center gap-2 overflow-clip rounded-surface border border-success bg-success-bg px-6 py-3 text-success",
          icon: "flex size-6 shrink-0 items-center justify-center",
          content: "flex-1",
          title: "text-base leading-6 font-semibold whitespace-nowrap",
          closeButton:
            "order-last ml-2 flex size-6 shrink-0 cursor-pointer items-center justify-center text-success",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
