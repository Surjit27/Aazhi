# Client feature flags

Loaded on client portal bootstrap via `useFeatureFlagsStore`. Until `loaded`, nav items default to **enabled** to avoid flicker.

Admins edit flags under **Settings → Feature flags** (`navPath` or `key`). After changes, refocus the client tab or reload.

Disabled flags hide routes in client nav but do not block deep links—add route guards if you need hard enforcement.

*Last updated: 2026-12-05*