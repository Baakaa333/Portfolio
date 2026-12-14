# Security Policy

- **Input Sanitization:** Contact API endpoints validate and sanitize sender `name`, `email`, and `message` fields before processing.
- **CORS Enforcement:** Backend API routes restrict cross-origin requests to the configured portfolio frontend origin.
- **Secret Hygiene:** Keep API keys, SMTP credentials, and `.env` files excluded from version control.
