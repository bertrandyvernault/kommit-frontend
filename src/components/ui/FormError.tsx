type FormErrorProps = {
  message?: string
}

export default function FormError({ message }: FormErrorProps) {
  if (!message) return null

  return (
    <p role="alert" className="text-center text-sm text-warning">
      {message}
    </p>
  )
}
