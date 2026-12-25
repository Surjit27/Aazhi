# Three-repo integration flow

```text
Browser → Frontend (5173) → Node API (4000) → Redis/BullMQ → Python (4100)
```

1. **Auth and CRUD** — Frontend ↔ Node only.
2. **Index / decode** — Node enqueues work, calls Python with `X-Internal-Key`, stores results in Postgres/Mongo per architecture docs.
3. **Contracts** — Python `app/contracts/` and OpenAPI at `:4100/openapi.json`; update Node client and Frontend services together.

*Last updated: 2026-12-25*