"""Parses and normalizes allowed CORS origins from environment configuration."""

DEFAULT_ORIGINS = (
    "http://localhost:5173",
    "http://127.0.0.1:5173",
)


def parse_cors_origins(raw_value: str | None) -> list[str]:
    if not raw_value or not raw_value.strip():
        return list(DEFAULT_ORIGINS)

    origins: list[str] = []
    for entry in raw_value.split(","):
        cleaned = entry.strip().rstrip("/")
        if cleaned and cleaned.startswith(("http://", "https://")) and cleaned not in origins:
            origins.append(cleaned)

    return origins or list(DEFAULT_ORIGINS)