# Frontend smoke checklist

Quick manual pass after risky UI changes:

- [ ] **home.localhost:5173** — marketing loads, sign-in form posts
- [ ] **client.localhost:5173** — dashboard, explorer shell, feature-flagged nav
- [ ] **admin.localhost:5173** — settings layout, history tables paginate
- [ ] Logout clears session; hard refresh stays signed out

**Integration:** doc fixes merge to `main` (direct push or PR); default branch must stay `main` for contribution graph credit.

*Last updated: 2026-11-30*