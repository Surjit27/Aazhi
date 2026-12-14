export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 200

export function clampLimit(raw, { def = DEFAULT_PAGE_SIZE, max = MAX_PAGE_SIZE } = {}) {
  const n = Number(raw)
  if (!Number.isFinite(n)) return def
  return Math.min(Math.max(Math.trunc(n), 1), max)
}

export function clampOffset(raw) {
  const n = Number(raw)
  if (!Number.isFinite(n)) return 0
  return Math.max(Math.trunc(n), 0)
}