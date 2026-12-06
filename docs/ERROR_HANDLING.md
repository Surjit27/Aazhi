# Frontend error handling

- **API errors:** `apiFetch` throws with `message` and optional `status`—surface in UI toasts or inline forms.
- **401:** auth store should clear token and route to login (portal-specific).
- **Network:** distinguish `Failed to fetch` (API down) from validation **400** responses.

Reload after API deploy so lazy chunks and env-backed URLs stay current.

Show **actionable** copy on 403 (wrong portal or role) vs 401 (session expired).

Map **twoFactorRequired** login responses to the dedicated verify screen, not a generic toast.

*Last updated: 2026-12-06*