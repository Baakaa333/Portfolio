# Cybersecurity Labs & Writeup Schema

Security research case studies in `PROFILE.labs` (`frontend/src/data/profile.js`) follow a consistent structure rendered in both Clean and Terminal views:

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Stable identifier (e.g., `lab_001`) |
| `title` | `string` | Concise assessment title |
| `category` | `string` | Domain (`Wireless Security`, `Infrastructure Hardening`, `CTF / Offensive`, `Home Lab`) |
| `classification` | `string` | Visual tier badge (`UNCLASSIFIED`, `RESTRICTED`, `CONFIDENTIAL`) |
| `tools` | `string[]` | Security toolset used during the assessment |
| `outcome` | `string` | Measurable remediation or detection deliverable |

Filtering across classification tiers and tool badges is handled by `filterSecurityLabs` (`frontend/src/utils/labFilter.js`).