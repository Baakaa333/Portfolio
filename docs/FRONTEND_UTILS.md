# Frontend Pure Utilities

Pure, side-effect-free helpers in `frontend/src/utils/` support UI polish, diagnostics, and accessibility without coupling to React state:

- `scrollProgress.js` — Clamped `0..100` scroll progress calculator for reading indicators.
- `tagFrequency.js` — Deterministic tag counter sorted by frequency then alphabetically.
- `reducedMotion.js` — Safe `prefers-reduced-motion` guard for animations and SSR contexts.
- `relativeTime.js` — Compact relative timestamps for telemetry logs (`just now`, `12s ago`, `4h ago`).
- `byteSize.js` — Human-readable byte formatter (`B`, `KB`, `MB`, `GB`, `TB`).
- `slugify.js` — ASCII anchor slug normalizer for deep-linked headings and project routes.

Run `node scripts/verify-dec-utils.mjs` to execute smoke checks directly in Node.