# Client-side utilities (`src/lib`, `src/utils`)

Small shared modules added for pagination, HTTP errors, feature flags, and scheduler labels.

| Module | Role |
|--------|------|
| `lib/httpError.js` | `messageFromApiError`, 401/403 helpers |
| `lib/retryAfter.js` | Parse `Retry-After` on 429 responses |
| `lib/featureFlagKey.js` | Normalize flag keys for lookup |
| `utils/offsetPagination.js` | `clampLimit` / `clampOffset` |
| `utils/safeDate.js` | Invalid-safe ISO parsing for formatters |
| `utils/cronLabel.js` | Recurrence labels for job UI |

Prefer importing from `lib/clientUtils.js` when you need several helpers in one feature.

*Last updated: 2026-12-22*