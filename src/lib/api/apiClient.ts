const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export const getJson = async <T>(path: string, acceptedStatuses: number[] = [200]): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`)

  if (!acceptedStatuses.includes(response.status)) {
    throw new Error(`${path} a répondu ${response.status}.`)
  }

  return (await response.json()) as T
}
