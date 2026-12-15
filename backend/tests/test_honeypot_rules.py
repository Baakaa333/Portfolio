import unittest
from backend.utils.honeypot_rules import is_honeypot_path, build_lockout_event


class HoneypotRuleTests(unittest.TestCase):
    def test_detects_sensitive_recon_paths(self):
        self.assertTrue(is_honeypot_path("/.env"))
        self.assertTrue(is_honeypot_path("/wp-login.php"))
        self.assertFalse(is_honeypot_path("/api/profile"))

    def test_builds_structured_lockout_event(self):
        evt = build_lockout_event("/.git/config", "10.0.0.9", "curl/8.0")
        self.assertEqual(evt["code"], "403-MAINFRAME-LOCKOUT")
        self.assertEqual(evt["origin_ip"], "10.0.0.9")


if __name__ == "__main__":
    unittest.main()