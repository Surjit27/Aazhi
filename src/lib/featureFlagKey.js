const KEY_RE = /^[a-z][a-z0-9_.]{1,63}$/

export function normalizeFeatureFlagKey(raw) {
  return String(raw ?? '')
    .trim()
    .toLowerCase()
}

export function isValidFeatureFlagKey(key) {
  return KEY_RE.test(normalizeFeatureFlagKey(key))
}