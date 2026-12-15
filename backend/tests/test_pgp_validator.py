import unittest
from backend.utils.pgp_validator import is_valid_pgp_armored_message


class PgpValidatorTests(unittest.TestCase):
    def test_accepts_well_formed_pgp_armor(self):
        sample = (
            "-----BEGIN PGP MESSAGE-----\n\n"
            "wcBMA1234567890ABCDEF==\n"
            "-----END PGP MESSAGE-----"
        )
        self.assertTrue(is_valid_pgp_armored_message(sample))

    def test_rejects_plaintext_or_empty_body(self):
        self.assertFalse(is_valid_pgp_armored_message("hello world"))
        self.assertFalse(
            is_valid_pgp_armored_message(
                "-----BEGIN PGP MESSAGE-----\n-----END PGP MESSAGE-----"
            )
        )


if __name__ == "__main__":
    unittest.main()