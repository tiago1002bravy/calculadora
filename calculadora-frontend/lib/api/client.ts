const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init.headers,
    },
    cache: 'no-store',
  })

  const data = await response.json()

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data.error ?? 'UNKNOWN_ERROR',
      data.message ?? 'Erro desconhecido',
      data.details,
    )
  }

  return data as T
}
