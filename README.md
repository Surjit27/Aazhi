# Deepe · Frontend (Aazhi)

React + Vite UI for **Deepe**: multi-hostname portals (**home**, **client**, **admin**) over a single build. Talks to the [Node API](https://github.com/Surjit27/Aazhi-js-backend); AI index/decode is orchestrated by Node via [Python-backend](https://github.com/Surjit27/Deepe-agent-backend).

**Project scope and three-repo layout:** [docs/PROJECT_AND_SCOPE.md](docs/PROJECT_AND_SCOPE.md)  
**Local dev issues:** [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)  
**Local ports:** [docs/LOCAL_PORTS.md](docs/LOCAL_PORTS.md)  
**Dev workflow:** [docs/DEV_WORKFLOW.md](docs/DEV_WORKFLOW.md)  
**Smoke checklist:** [docs/SMOKE_CHECKLIST.md](docs/SMOKE_CHECKLIST.md)  
**Git identity:** [docs/GIT_IDENTITY.md](docs/GIT_IDENTITY.md)  
**API surfaces:** [docs/API_SURFACES.md](docs/API_SURFACES.md)  
**Error handling:** [docs/ERROR_HANDLING.md](docs/ERROR_HANDLING.md)  
**Feature flags:** [docs/FEATURE_FLAGS.md](docs/FEATURE_FLAGS.md)  
**Personal settings:** [docs/PERSONAL_SETTINGS.md](docs/PERSONAL_SETTINGS.md)  
**Two-factor auth:** [docs/TWO_FACTOR.md](docs/TWO_FACTOR.md)  
**Admin settings:** [docs/ADMIN_SETTINGS.md](docs/ADMIN_SETTINGS.md)  
**Client access:** [docs/CLIENT_ACCESS.md](docs/CLIENT_ACCESS.md)  
**Deep explorer:** [docs/DEEP_EXPLORER.md](docs/DEEP_EXPLORER.md)  
**Workflow builder:** [docs/WORKFLOW_BUILDER.md](docs/WORKFLOW_BUILDER.md)  
**Mock servers:** [docs/MOCK_SERVERS.md](docs/MOCK_SERVERS.md)  
**Event scheduler:** [docs/EVENT_SCHEDULER.md](docs/EVENT_SCHEDULER.md)  
**Client utilities:** [docs/CLIENT_UTILS.md](docs/CLIENT_UTILS.md)  
**End-of-year smoke:** [docs/END_OF_YEAR_SMOKE.md](docs/END_OF_YEAR_SMOKE.md)  
**Holiday ops:** [docs/HOLIDAY_OPS.md](docs/HOLIDAY_OPS.md)  
**Integration flow:** [docs/INTEGRATION_FLOW.md](docs/INTEGRATION_FLOW.md)  
**January smoke:** [docs/JAN_SMOKE.md](docs/JAN_SMOKE.md)  
**Catch-up log:** [docs/CATCHUP_LOG.md](docs/CATCHUP_LOG.md)  
**GitHub integration branch:** `main` (commits here count on your contribution graph).

## Local dev

```bash
npm install
npm run dev
```

| Host | Purpose |
|------|---------|
| http://home.localhost:5173 | Public marketing, sign-up / sign-in |
| http://client.localhost:5173 | Client portal (explorer, backends, Deep) |
| http://admin.localhost:5173 | Admin portal (users, settings, history) |

Production builds: `npm run build` then `npm run preview` (default preview port **4173**—update hosts if you test portals against preview).

Add to `/etc/hosts` if needed:

```text
127.0.0.1 home.localhost client.localhost admin.localhost
```

Plain `http://localhost:5173` redirects to **client** host.

API default: `http://localhost:4000` (start `backend/` first).

## Stack

React 18, React Router 7, Tailwind 4, Zustand, React Flow (`@xyflow/react`), Monaco, Recharts.