# MERN API Endpoints Quick Reference

| Method | Path | Purpose |
| :--- | :--- | :--- |
| `GET` | `/` | Service heartbeat and active storage mode (`mongodb` vs `in-memory-fallback`) |
| `GET` | `/api/profile` | Canonical profile, roles, skills, labs, and showcase projects |
| `GET` | `/api/resume` | Downloadable MITRE CVE-styled markdown dossier |
| `GET` | `/api/nodes` | Geographic project node coordinates for the 3D/ASCII globe |
| `POST` | `/api/nodes/target` | Simulated handshake telemetry stream for a target node ID or IP |
| `POST` | `/api/contact` | Archives OpenPGP ASCII-armored visitor messages |