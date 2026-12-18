"""Enforces request Content-Length ceilings before parsing untrusted JSON payloads."""

DEFAULT_MAX_BODY_BYTES = 64 * 1024  # 64 KB


def is_content_length_allowed(
    content_length_header: str | None,
    max_bytes: int = DEFAULT_MAX_BODY_BYTES,
) -> bool:
    if content_length_header is None or content_length_header.strip() == "":
        return True
    try:
        size = int(content_length_header.strip())
    except ValueError:
        return False
    return 0 <= size <= max(1024, int(max_bytes))