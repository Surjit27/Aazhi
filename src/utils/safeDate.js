export function parseIsoDate(iso) {
  if (!iso) return null
  const t = new Date(iso).getTime()
  return Number.isFinite(t) ? new Date(t) : null
}