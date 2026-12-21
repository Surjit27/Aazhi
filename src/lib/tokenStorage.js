/** Local/session storage keys for portal JWTs. */
export const TOKEN_STORAGE_KEYS = {
  LEGACY: 'aazhi_token',
  ADMIN: 'aazhi_token_admin',
  CLIENT: 'aazhi_token_client',
}

export function tokenStorageKeyForPortal(portal) {
  return portal === 'admin' ? TOKEN_STORAGE_KEYS.ADMIN : TOKEN_STORAGE_KEYS.CLIENT
}