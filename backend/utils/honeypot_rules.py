"""Probe detection helpers for common reconnaissance and fuzzing paths."""
from datetime import datetime, timezone
import re

PROBE_REGEX = re.compile(
    r"(/admin|/\.env|/wp-|/phpmyadmin|/config|/\.git|/etc/passwd|/api/v[0-9]|/actuator)",
    re.IGNORECASE,
)


def is_honeypot_path(path: str) -> bool:
    if not isinstance(path, str):
        return False
    return bool(PROBE_REGEX.search(path))


def build_lockout_event(path: str, ip: str, user_agent: str) -> dict:
    return {
        "status": "BREACH_DETECTED",
        "code": "403-MAINFRAME-LOCKOUT",
        "target_path": path,
        "origin_ip": ip or "UNKNOWN",
        "user_agent": (user_agent or "UNKNOWN")[:200],
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }