import unittest
from backend.utils.sanitizer import sanitize_display_name, is_valid_sender_email


class SanitizerTests(unittest.TestCase):
    def test_strips_control_chars_and_collapses_whitespace(self):
        self.assertEqual(sanitize_display_name("  Prajwal\x00   Chaudhary  "), "Prajwal Chaudhary")

    def test_validates_email_format(self):
        self.assertTrue(is_valid_sender_email("baakaa@example.com"))
        self.assertFalse(is_valid_sender_email("not-an-email"))


if __name__ == "__main__":
    unittest.main()