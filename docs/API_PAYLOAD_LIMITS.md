# Request Size Limits & Pre-Encryption Validation

## Client-Side Validation (`contactValidator.js`)

Before invoking `openpgp.encrypt` in the browser, `validateContactDraft` enforces:
- `name`: `2` to `80` characters
- `email`: RFC-compatible address pattern
- `message`: `10` to `4,000` characters

## Server-Side Payload Guard (`payload_guard.py`)

`is_content_length_allowed` enforces a `64 KB` ceiling on incoming `Content-Length` headers, ensuring oversized payloads are rejected before JSON deserialization or PGP armor inspection.