export function isUnauthorizedError(err) {
  return err?.status === 401
}

export function isForbiddenError(err) {
  return err?.status === 403
}

/** Prefer API `{ error }` payload attached by `apiFetch`. */
export function messageFromApiError(err, fallback = 'Request failed') {
  if (err?.data?.error) return String(err.data.error)
  if (err?.message) return err.message
  return fallback
}