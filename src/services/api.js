import { API_BASE_URL } from '@/constants/apiEndpoints'

export class ApiError extends Error {
  constructor(status, responseBody, message) {
    super(message ?? `HTTP ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.responseBody = responseBody
  }
}

/**
 * Generic REST client: one function for every endpoint.
 * Pass paths from `ENDPOINTS` in `@/constants/apiEndpoints.js`.
 */
export async function apiRequest(method, path, options) {
  const url = path.startsWith('http')
    ? path
    : `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`

  const headers = new Headers(options?.headers)
  const hasBody =
    options?.body !== undefined && method !== 'GET' && method !== 'DELETE'
  if (hasBody) {
    headers.set('Content-Type', 'application/json')
  }

  const res = await fetch(url, {
    method,
    headers,
    body: hasBody ? JSON.stringify(options.body) : undefined,
  })

  const text = await res.text()
  if (!res.ok) {
    throw new ApiError(res.status, text)
  }

  if (!text || text === 'null') {
    return undefined
  }

  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}
