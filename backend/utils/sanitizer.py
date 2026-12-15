"""Input sanitization utilities for public FastAPI endpoints."""
import re

EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")
CONTROL_CHARS = re.compile(r"[\x00-\x1f\x7f]")


def sanitize_display_name(raw_name: str, max_len: int = 80) -> str:
    if not isinstance(raw_name, str):
        return ""
    stripped = CONTROL_CHARS.sub("", raw_name)
    collapsed = re.sub(r"\s+", " ", stripped).strip()
    return collapsed[:max_len]


def is_valid_sender_email(raw_email: str) -> bool:
    if not isinstance(raw_email, str):
        return False
    candidate = raw_email.strip()
    return 3 <= len(candidate) <= 254 and bool(EMAIL_PATTERN.match(candidate))