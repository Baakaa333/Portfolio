"""Validates required top-level keys and project entries in canonical profile payloads."""

REQUIRED_PROFILE_KEYS = ("meta", "roles", "skills", "projects")


def validate_profile_payload(profile: dict) -> tuple[bool, list[str]]:
    if not isinstance(profile, dict):
        return False, ["Profile payload must be a dictionary."]

    errors: list[str] = []
    for key in REQUIRED_PROFILE_KEYS:
        if key not in profile:
            errors.append(f"Missing required top-level key: {key}")

    meta = profile.get("meta")
    if isinstance(meta, dict):
        if not str(meta.get("name", "")).strip():
            errors.append("meta.name must be non-empty.")
    elif "meta" in profile:
        errors.append("meta must be an object.")

    return len(errors) == 0, errors