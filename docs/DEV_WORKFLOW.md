# Frontend dev workflow

Start the day with `git pull origin main` in **Frontend**, **backend**, and **Python-backend**—the three repos do not share one git root.

Typical loop when changing UI across the three-repo Deepe stack:

1. `cd backend && docker compose up -d` — Postgres, Redis, Mongo, API.
2. `cd Python-backend && uvicorn app.main:app --reload --port 4100` (when testing index/decode).
3. `cd Frontend && npm run dev` — portals on port **5173**.
4. Log in on **client.localhost** or **admin.localhost** (see [LOCAL_PORTS.md](./LOCAL_PORTS.md)).

Before opening a PR: `npm run build` and spot-check **client**, **admin**, and **home** hostnames.

After API contract changes, grep Frontend for the route or store name and update `src/lib/api.js` callers. Keep [PROJECT_AND_SCOPE.md](./PROJECT_AND_SCOPE.md) in sync when scope shifts.

5. After push: confirm GitHub default branch is **`main`** on [Surjit27/Aazhi](https://github.com/Surjit27/Aazhi) so contributions count.

Before a break: run [END_OF_YEAR_SMOKE.md](./END_OF_YEAR_SMOKE.md) or [HOLIDAY_OPS.md](./HOLIDAY_OPS.md) across all three repos.

*Last updated: 2026-12-24*