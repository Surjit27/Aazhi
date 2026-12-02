# API surfaces (browser → Node)

| Portal host | Typical `X-App-Surface` | Auth |
|-------------|---------------------------|------|
| home.localhost | (minimal / public routes) | signup, login handoff |
| client.localhost | `client` | JWT for tenant features |
| admin.localhost | `admin` | JWT + admin role |

Misconfigured surface headers often show up as **403** or empty lists—not CORS failures.

*Last updated: 2026-12-02*