# Client-Side OpenPGP Contact Encryption

The portfolio contact pipeline ensures plaintext visitor messages are never persisted on the backend server.

## End-to-End Flow

1. **Public Key Loading**: The browser loads the armored PGP public key from `PROFILE.pgpPublicKey` via `usePGP.js` (`openpgp` v6).
2. **Browser Encryption**: Plaintext message content is encrypted client-side into an ASCII-armored `-----BEGIN PGP MESSAGE-----` block before transmission.
3. **Zero-Plaintext Persistence**: `backend/routers/contact.py` records only `name`, `email`, `timestamp`, and `encrypted_message` while validating armor integrity with `backend/utils/pgp_validator.py`.