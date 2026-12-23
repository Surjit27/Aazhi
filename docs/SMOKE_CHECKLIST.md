# Frontend smoke checklist

Quick manual pass after risky UI changes:

- [ ] **home.localhost:5173** — marketing loads, sign-in form posts
- [ ] **client.localhost:5173** — dashboard, explorer shell, feature-flagged nav
- [ ] **admin.localhost:5173** — settings layout, history tables paginate
- [ ] Admin **Settings → Email / API** detail drawers open without 404
- [ ] Logout clears session; hard refresh stays signed out

**Integration:** doc fixes merge to `main` (direct push or PR); default branch must stay `main` for contribution graph credit.

- [ ] Client **history** tables sort/paginate without console errors

- [ ] **home.localhost** — sign-up validation messages render (not blank screen)

- [ ] Admin **Settings → API** provider list loads

- [ ] **client** `/deep/explorer` shell loads (graph may be empty without backend)

- [ ] **jobs** / scheduler page loads schedules without table errors

- [ ] See [END_OF_YEAR_SMOKE.md](./END_OF_YEAR_SMOKE.md) before long downtime

*Last updated: 2026-12-23*