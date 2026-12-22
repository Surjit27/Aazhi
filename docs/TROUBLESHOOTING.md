# Frontend troubleshooting

Common issues when running the Deepe client portals locally.

## Portal hostname does not load

The app expects **hostname-based portals**, not only `localhost`.

1. Add entries to `/etc/hosts` (or use a DNS hook your OS supports):

   ```text
   127.0.0.1 home.localhost client.localhost admin.localhost
   ```

2. Open **http://client.localhost:5173** (not `http://127.0.0.1:5173` unless redirects are configured).

3. Plain `http://localhost:5173` should redirect to the client surface; if it does not, confirm `vite.config.js` dev server host settings.

## API errors or CORS in the browser

1. Start the **Node API** on port **4000** before exercising authenticated routes.
2. Confirm `VITE_API_URL` (or your env equivalent in `.env`) points at `http://localhost:4000`.
3. Match **surface** headers: client routes send `X-App-Surface: client`; admin routes use `admin`.

## Feature flags hide sidebar items

Client nav respects flags from `GET /api/client/feature-flags`. If routes disappear:

1. Sign in on **client.localhost** (not home/admin).
2. In admin, open **Settings → Feature flags** and enable the nav path or flag key.
3. Hard-refresh the client portal after saving.

## Blank page after route change (lazy chunks)

Routes use `React.lazy`. A failed dynamic import usually means a stale Vite HMR bundle—restart `npm run dev` and hard-refresh. Check the browser console for `Failed to fetch dynamically imported module`.

## Two-factor login loops

If login succeeds but returns to the form, complete **Settings → Security → Two-factor** or use the pending login code screen. Clear `localStorage` auth keys only as a last resort (`deepe.auth.token`).

## Monaco / code editor blank

1. Monaco is loaded from `src/lib/monaco.js` on boot—wait for first paint before opening Deep explorer tabs.
2. If workers fail in dev, allow `blob:` and worker URLs in any strict CSP you add locally.
3. Run `npm run build` once to confirm production chunk paths; dev-only HMR glitches clear after restart.

## Explorer / index stuck on “pending”

Full index flows need **Redis**, **Postgres**, and the **Python worker** (4100). Without Python, Node may enqueue jobs but never receive `GraphSnapshot` payloads—check Node logs and `Python-backend/docs/TROUBLESHOOTING.md`.

## `npm run build` fails on memory

Large Monaco chunks need Node **≥ 18** and default heap. Try `NODE_OPTIONS=--max-old-space-size=4096 npm run build` before debugging source errors.

## React Flow / xyflow layout broken

1. Confirm `@xyflow/react/dist/style.css` is imported in `main.jsx`.
2. Parent containers need explicit height—Flow tabs inside flex layouts may collapse to zero until you set `min-height`.
3. After upgrades, delete `node_modules/.vite` and restart dev.

## `X-App-Surface` / wrong portal data

Admin APIs reject client-only fields when the surface header is wrong. Check `src/lib/api.js` for surface constants on each portal bootstrap.

## Related docs

- [PROJECT_AND_SCOPE.md](./PROJECT_AND_SCOPE.md) — what this repo owns
- `backend/docs/TROUBLESHOOTING.md` — API and Docker
- `Python-backend/docs/TROUBLESHOOTING.md` — internal worker

## Stale API URL after `.env` change

Restart Vite after changing `VITE_API_URL`—import.meta.env is fixed at dev server start.

## Too many requests (429)

If the API rate-limits login or public routes, wait for `retryAfterSeconds` on the thrown error or inspect the `Retry-After` response header. Do not hammer refresh in a loop.

## Zustand state looks stale across portals

Each hostname is a separate SPA instance—do not expect shared store between client and admin tabs.

## `/forbidden` after navigation

Client users hitting admin-only paths get redirected—check role and hostname before filing API bugs.

*Last updated: 2026-12-22*