"""Validates OpenPGP ASCII-armored message blocks submitted by the contact form."""

PGP_BEGIN_HEADER = "-----BEGIN PGP MESSAGE-----"
PGP_END_FOOTER = "-----END PGP MESSAGE-----"


def is_valid_pgp_armored_message(ciphertext: str, max_length: int = 32_768) -> bool:
    if not isinstance(ciphertext, str):
        return False
    cleaned = ciphertext.strip()
    if not cleaned or len(cleaned) > max_length:
        return False
    if not cleaned.startswith(PGP_BEGIN_HEADER) or not cleaned.endswith(PGP_END_FOOTER):
        return False
    inner = cleaned[len(PGP_BEGIN_HEADER) : -len(PGP_END_FOOTER)].strip()
    return len(inner) >= 16