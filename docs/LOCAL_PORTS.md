# Local ports (Deepe stack)

| Service | Default port | Health / docs |
|---------|--------------|---------------|
| Vite dev server | 5173 | http://client.localhost:5173 |
| Vite preview | 4173 | `npm run preview` |
| Node API | 4000 | `GET /health` or `/ready` (see backend README) |
| Python worker | 4100 | `GET /health` |
| Postgres (host) | 5433 | via `backend` Docker Compose |
| Redis | 6379 | BullMQ |
| MongoDB | 27017 | snapshots / snippets |

Keep `.env` in Frontend, `backend`, and `Python-backend` aligned on these values.

**Admin API surface:** browser calls still hit Node **4000**; admin UI is only on **admin.localhost:5173** in dev.

Local dev uses **HTTP** hostnames. TLS termination belongs in production ingress—not Vite.

Use one terminal tab per long-running service (Compose, uvicorn, Vite) so logs stay readable.

Mock traffic may use additional ports—document per-backend in registry notes.

*Last updated: 2026-12-11*