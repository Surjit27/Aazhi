# API surfaces (browser → Node)

| Portal host | Typical `X-App-Surface` | Auth |
|-------------|---------------------------|------|
| home.localhost | (minimal / public routes) | signup, login handoff |
| client.localhost | `client` | JWT for tenant features |
| admin.localhost | `admin` | JWT + admin role |

Misconfigured surface headers often show up as **403** or empty lists—not CORS failures.

Home portal routes should not send client/admin surface headers unless calling a shared auth endpoint.

Client **access** routes still send surface `client` even when managing roles.

*Last updated: 2026-12-08*