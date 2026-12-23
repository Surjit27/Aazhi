# End-of-year smoke (three repos)

Quick pass before holidays or a long break:

1. Pull **`main`** in `Frontend`, `backend`, and `Python-backend`.
2. `docker compose up` in **backend**; start **Python** worker and **Vite** dev.
3. Hit **health** on Node (`:4000`) and Python (`:4100`).
4. Client portal: sign-in, feature-flag nav, one history table page.
5. Admin: feature flags list loads; job triggers list shows **recurrenceLabel**.

*Last updated: 2026-12-23*