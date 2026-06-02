import unittest
from backend.utils.security_headers import get_default_security_headers


class SecurityHeadersTests(unittest.TestCase):
    def test_includes_core_hardening_headers(self):
        headers = get_default_security_headers()
        self.assertEqual(headers["X-Content-Type-Options"], "nosniff")
        self.assertEqual(headers["X-Frame-Options"], "DENY")
        self.assertIn("camera=()", headers["Permissions-Policy"])


if __name__ == "__main__":
    unittest.main()