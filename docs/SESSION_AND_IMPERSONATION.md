# Sessions and impersonation

- **Admin** and **client** tokens are stored under different keys (`tokenStorage.js`).
- **Impersonation** uses `sessionStorage` so a support tab does not overwrite the admin’s normal client session.
- `/session` exchange route applies a one-time impersonation token from admin tooling.

*Last updated: 2026-12-26*