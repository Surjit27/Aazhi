# Holiday / low-traffic ops (frontend)

If you only need the UI during a break:

1. Node API + DB up (`backend/docker compose up -d`).
2. `npm run dev` in **Frontend** — no Python required for login and settings.
3. Skip index/decode flows until the Python worker is running on **4100**.

*Last updated: 2026-12-24*