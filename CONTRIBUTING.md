# Contributing & Maintenance

1. Keep `frontend/` and `backend/` changes isolated in clear, descriptive commits.
2. Verify production builds succeed locally before pushing to `main`.
3. Never commit `.env` secrets or `node_modules/` directories.

## Pull Request Checklist

- Create a short-lived topic branch (`feat/*`, `fix/*`, `docs/*`, `test/*`) off `main`.
- Run `node scripts/verify-server-guards.mjs` and `node scripts/verify-frontend-utils.mjs` before merging.
- Delete topic branches once merged to keep `origin` clean.
