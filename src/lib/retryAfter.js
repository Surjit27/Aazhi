/** Parse `Retry-After` seconds from a fetch Response (429). */
export function parseRetryAfterSeconds(response) {
  const raw = response?.headers?.get?.('Retry-After')
  if (!raw) return null
  const secs = Number(raw)
  if (Number.isFinite(secs) && secs >= 0) return Math.ceil(secs)
  const when = Date.parse(raw)
  if (Number.isFinite(when)) return Math.max(0, Math.ceil((when - Date.now()) / 1000))
  return null
}