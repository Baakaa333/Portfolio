"""Formatting and bounded retention helpers for encrypted contact submissions."""


def format_receipt_code(numeric_id: int) -> str:
    safe_id = max(1, int(numeric_id))
    return f"MSG-{safe_id:05d}"


def trim_submission_history(entries: list[dict], max_entries: int = 500) -> list[dict]:
    limit = max(1, int(max_entries))
    if len(entries) <= limit:
        return list(entries)
    return list(entries[-limit:])