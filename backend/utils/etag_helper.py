"""Computes deterministic weak ETags for canonical JSON profile responses."""
import hashlib
import json


def compute_json_etag(payload: dict) -> str:
    serialized = json.dumps(payload, sort_keys=True, separators=(",", ":")).encode("utf-8")
    digest = hashlib.sha256(serialized).hexdigest()[:16]
    return f'W/"{digest}"'