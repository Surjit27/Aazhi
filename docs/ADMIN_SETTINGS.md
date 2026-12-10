# Admin settings layout

**Settings** uses nested routes under `/settings/*`: personal, email providers, API tokens, feature flags.

Legacy URLs redirect to the new paths—see `routes/index.jsx` redirect helpers.

Nested settings tabs preserve URL on refresh—bookmark `/settings/email` when testing providers.

*Last updated: 2026-12-10*