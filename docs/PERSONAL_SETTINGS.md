# Personal settings (admin)

Surfaced in **Settings → Personal** for admins. Backed by Node `personalSettings` APIs; stored on the user record.

Changes apply to the signed-in admin only—not tenant-wide client config.

PATCH responses should drive form state—avoid caching stale settings in localStorage.

*Last updated: 2026-12-06*