# Portfolio Testing & Verification Guide

## Backend Unit Tests (`unittest`)

Pure Python unit tests live under `backend/tests/` and require zero external database or network fixtures:

- `test_pgp_validator.py` — Validates OpenPGP ASCII-armored message headers, footers, and payload bounds.
- `test_sanitizer.py` — Verifies control-character stripping and sender email formatting.
- `test_rate_limit.py` — Exercises sliding-window IP rate limiting across time windows.
- `test_honeypot_rules.py` — Tests recon path detection (`/.env`, `/.git`, `/wp-login.php`) and `403-MAINFRAME-LOCKOUT` telemetry payloads.
- `test_health.py` & `test_node_metrics.py` — Verifies `/health` diagnostics and node cluster latency summaries.

## Running All Checks

```bash
python scripts/verify_portfolio.py
```