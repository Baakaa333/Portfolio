# Honeypot Middleware & Recon Detection

`backend/main.py` and `backend/utils/honeypot_rules.py` intercept automated vulnerability scanners probing common administrative or credential paths (`/.env`, `/.git`, `/wp-admin`, `/phpmyadmin`, `/etc/passwd`, `/actuator`).

## Behavior

- Matching requests short-circuit before router dispatch with HTTP `403 Forbidden` and code `403-MAINFRAME-LOCKOUT`.
- Frontend 404/honeypot views (`Honeypot404.jsx`) mirror the cyber-defense theme while avoiding sensitive stack trace disclosure.