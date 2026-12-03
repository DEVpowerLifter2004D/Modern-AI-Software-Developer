// In development the Vite proxy forwards /api to the local server, so an empty
// base works. In production VITE_API_URL points at the deployed backend.
export const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '')

export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`
}
