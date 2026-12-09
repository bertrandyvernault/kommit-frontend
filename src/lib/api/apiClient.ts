import type { ApiError } from '@/types/apiContract'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export class ApiRequestError extends Error {
  readonly apiError: ApiError

  constructor(apiError: ApiError) {
    super(apiError.message)
    this.apiError = apiError
  }
}

// Front et back sont sur 2 origines : sans `credentials: 'include'`, le cookie de session ne part pas.
const request = (path: string, init?: RequestInit) =>
  fetch(`${API_URL}${path}`, { credentials: 'include', ...init })

const readJson = async (response: Response): Promise<unknown> => {
  const text = await response.text()
  return text ? JSON.parse(text) : null
}

export const getJson = async <T>(path: string, acceptedStatuses: number[] = [200]): Promise<T> => {
  const response = await request(path)

  if (!acceptedStatuses.includes(response.status)) {
    throw new Error(`${path} a répondu ${response.status}.`)
  }

  return (await readJson(response)) as T
}

export const postJson = async <T>(path: string, body: unknown = {}): Promise<T> => {
  const response = await request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    throw new ApiRequestError((await readJson(response)) as ApiError)
  }

  return (await readJson(response)) as T
}
